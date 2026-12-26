import fs from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';
import * as yaml from 'js-yaml';
import { marked } from 'marked';
import { isoDate, formatDate } from './format';

export { formatDate };

const contentDir = path.join(process.cwd(), 'content');
const publicDir = path.join(process.cwd(), 'public');

export function mediaExists(src) {
  if (!src) return false;
  if (/^https?:\/\//.test(src)) return true;
  return fs.existsSync(path.join(publicDir, String(src).replace(/^\//, '')));
}

function resolveMedia(src) {
  return mediaExists(src) ? src : null;
}

function readYaml(file) {
  return yaml.load(fs.readFileSync(path.join(contentDir, file), 'utf8')) || {};
}

// Width and height of a local image, read from the file header. Used to choose a frame that
// matches the photo instead of cropping it. Returns null for anything it cannot parse.
export function imageSize(src) {
  if (!src || /^https?:\/\//.test(src)) return null;
  const file = path.join(publicDir, String(src).replace(/^\//, ''));
  let buf;
  try {
    buf = fs.readFileSync(file);
  } catch {
    return null;
  }
  // PNG
  if (buf.length > 24 && buf[0] === 0x89 && buf[1] === 0x50) {
    return { w: buf.readUInt32BE(16), h: buf.readUInt32BE(20) };
  }
  // JPEG: walk the markers to the start-of-frame
  if (buf.length > 4 && buf[0] === 0xff && buf[1] === 0xd8) {
    let i = 2;
    while (i < buf.length - 9) {
      if (buf[i] !== 0xff) {
        i += 1;
        continue;
      }
      const marker = buf[i + 1];
      const len = buf.readUInt16BE(i + 2);
      if (marker >= 0xc0 && marker <= 0xcf && marker !== 0xc4 && marker !== 0xc8 && marker !== 0xcc) {
        return { h: buf.readUInt16BE(i + 5), w: buf.readUInt16BE(i + 7) };
      }
      i += 2 + len;
    }
  }
  return null;
}

export function getSite() {
  const site = readYaml('site.yml');
  return {
    ...site,
    portraitSrc: resolveMedia(site.portrait),
    rotating: Array.isArray(site.rotating) ? site.rotating : [],
  };
}

export function getAbout() {
  const data = readYaml('about.yml');
  const groups = Array.isArray(data.groups) ? data.groups : [];
  return {
    intro: data.intro || '',
    groups: groups
      .map((group) => ({
        title: group.title || 'Group',
        kicker: group.kicker || '',
        note: group.note || '',
        items: (Array.isArray(group.items) ? group.items : [])
          .filter((item) => item && (item.title || item.image))
          .map((item) => ({
            title: item.title || '',
            line: item.line || '',
            placeholder: Boolean(item.placeholder),
            imageSrc: resolveMedia(item.image),
          })),
      }))
      .filter((group) => group.items.length > 0),
  };
}

export function getExperience() {
  const data = readYaml('experience.yml');
  const roles = Array.isArray(data.roles) ? data.roles : [];
  return roles
    .filter((role) => role && role.role)
    .map((role) => ({
      role: role.role || '',
      employer: role.employer || '',
      period: role.period || '',
      duration: role.duration || '',
      summary: role.summary || '',
      current: Boolean(role.current),
    }));
}

export function getCertifications() {
  const data = readYaml('certifications.yml');
  const list = Array.isArray(data.certifications) ? data.certifications : [];
  return list
    .filter((item) => item && item.name)
    .map((item) => ({
      name: item.name,
      issuer: item.issuer || '',
      year: item.year ? String(item.year) : '',
      status: item.status || '',
      note: item.note || '',
    }));
}

function ratioOf(src) {
  const size = imageSize(src);
  return size && size.h ? size.w / size.h : null;
}

export function getTravel() {
  const data = readYaml('travel.yml');
  const trips = Array.isArray(data.trips) ? data.trips : [];
  const inspiration = Array.isArray(data.inspiration) ? data.inspiration : [];
  return {
    intro: data.intro || '',
    introNote: data.intro_note || '',
    trips: trips
      .filter((trip) => trip && trip.place)
      .map((trip) => ({
        place: trip.place || '',
        country: trip.country || '',
        date: trip.date ? String(trip.date) : '',
        line: trip.line || '',
        video: trip.video || '',
        placeholder: Boolean(trip.placeholder),
        imageSrc: resolveMedia(trip.image),
        imageRatio: ratioOf(trip.image),
        photos: (Array.isArray(trip.photos) ? trip.photos : [])
          .map((photo) => resolveMedia(photo))
          .filter(Boolean)
          .map((src) => ({ src, ratio: ratioOf(src) })),
      })),
    inspiration: inspiration
      .filter((item) => item && item.title)
      .map((item) => ({
        title: item.title || '',
        meta: item.meta || '',
        note: item.note || '',
        link: item.link || '',
        placeholder: Boolean(item.placeholder),
        posterSrc: resolveMedia(item.poster),
      })),
  };
}

export function getSkills() {
  const data = readYaml('skills.yml');
  const categories = Array.isArray(data.categories) ? data.categories : [];
  return categories
    .map((category) => ({
      name: category.name || 'Skills',
      skills: (category.skills || []).filter((skill) => skill && skill.label),
    }))
    .filter((category) => category.skills.length > 0);
}

function readMarkdownDir(dir) {
  const full = path.join(contentDir, dir);
  if (!fs.existsSync(full)) return [];
  return fs
    .readdirSync(full)
    .filter((file) => file.endsWith('.md'))
    .map((file) => {
      const raw = fs.readFileSync(path.join(full, file), 'utf8');
      const { data, content } = matter(raw);
      return {
        slug: file.replace(/\.md$/, ''),
        ...data,
        date: isoDate(data.date),
        tags: Array.isArray(data.tags) ? data.tags : [],
        body: content,
      };
    });
}

export function getProjects() {
  return readMarkdownDir('projects')
    .map((project) => ({
      ...project,
      imageSrc: resolveMedia(project.image),
      gallerySrc: (Array.isArray(project.gallery) ? project.gallery : [])
        .map((item) => (typeof item === 'string' ? item : item?.image))
        .map((item) => resolveMedia(item))
        .filter(Boolean),
      html: marked.parse(project.body),
    }))
    .sort((a, b) => Number(a.order ?? 99) - Number(b.order ?? 99));
}

export function getProject(slug) {
  return getProjects().find((project) => project.slug === slug) || null;
}

export function getProjectSlugs() {
  return getProjects().map((project) => project.slug);
}

export function getPosts() {
  return readMarkdownDir('posts')
    .filter((post) => !post.draft)
    .map((post) => {
      const words = post.body.trim().split(/\s+/).filter(Boolean).length;
      return {
        ...post,
        html: marked.parse(post.body),
        readingTime: Math.max(1, Math.round(words / 200)),
      };
    })
    .sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0));
}

export function getPost(slug) {
  return getPosts().find((post) => post.slug === slug) || null;
}

