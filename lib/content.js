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

