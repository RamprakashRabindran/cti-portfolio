# CTI portfolio — Ramprakash Rabindran

A personal site for a cyber threat intelligence analyst: home, projects, skills and newsletter.
White, typographic, minimal, with motion doing the work instead of colour.

- **Stack:** Next.js 15 (App Router), Tailwind CSS, Framer Motion, Decap CMS
- **Cost:** £0 / RM0. Runs on the Vercel free tier (Hobby) or Netlify free tier, on a free
  `*.vercel.app` subdomain. No paid services, no database.
- **Content:** Markdown and YAML files in `content/`, edited through `/admin` — no code needed.

## Run it locally

```bash
npm install
npm run dev          # http://localhost:3000
```

Production check:

```bash
npm run build
npm start
```

## Edit content

Two ways, both write the same files:

1. **Local, no login:** `npx decap-server` in one terminal, `npm run dev` in another, open
   http://localhost:3000/admin. Changes save straight to `content/` and `public/uploads/`.
2. **On the live site:** https://YOUR-PROJECT.vercel.app/admin — needs the one-time GitHub
   OAuth setup in step 5 below.

What you can edit without touching code:

| Area | Where |
| --- | --- |
| Name, greeting, headline, rotating words, availability, about, facts, portrait, email, links | Site settings |
| Projects: title, description, tags, order, link, PDF, screenshot, proof screenshots, write-up | Projects |
| Skills: categories, order, labels, logos, notes | Skills list |
| Newsletter posts: VIA / TIA / Vulnerability Assessment write-ups, What? / Why? block, advisory detail fields, draft toggle | Newsletter |

Skills order on the page is the order of the list in the CMS. Drag to reorder.

## Newsletter posts

Three types, chosen in the Type field: **VIA** (vulnerability advisory), **TIA** (threat and actor
advisory) and **Vulnerability Assessment**. TIB is gone.

- VIA and TIA posts get a **What?** and **Why?** block at the end of the article, and an
  **Advisory detail** block with four rows: MITRE ATT&CK, Affected versions, Fixed versions, IOCs.
- Each of those four rows has its own *Applicable to this advisory?* switch. Switched off, the row
  prints "Not applicable." instead of leaving a gap. If all four are off, the whole detail block
  hides.
- Vulnerability Assessment posts show neither block. Fill the fields anyway or leave them empty;
  nothing from them renders.
- Each row's content is one entry per line, e.g. `T1190 Exploit Public-Facing Application`.
- The type filters on `/blog` are built from the post types themselves, so a new type of post
  appears there automatically.

## Your photos

The site checks for these files at build time. If one is missing you get a labelled dashed
placeholder instead of a broken image, so you can see exactly where each one lands.

| File | What it is |
| --- | --- |
| `public/images/portrait.jpg` | Portrait, 4:5 crop, about 1200 x 1500 px, home page |
| `public/images/projects/<project-slug>.jpg` | One screenshot per project, 16:9. The slug is the markdown filename, e.g. `advisory-automation-pipeline.jpg` |

Or just upload from the CMS — uploads go to `public/uploads/` and the path is written into
the content file for you. Per project you can also add several "proof screenshots" in the
gallery field; they show on the project page.

## Publish on Vercel (free subdomain)

1. **Create an empty GitHub repo** called `cti-portfolio` (no README, no .gitignore).
2. **Push this folder** from inside it:
   ```bash
   git init
   git add .
   git commit -m "Portfolio"
   git branch -M main
   git remote add origin https://github.com/YOUR-USERNAME/cti-portfolio.git
   git push -u origin main
   ```
3. **Import on Vercel:** vercel.com → sign up with GitHub (Hobby plan, free) → Add New →
   Project → pick the repo → framework is detected as Next.js → Deploy. No build settings to
   change and no environment variables needed for the site itself.
4. **Note the URL.** You get something like `cti-portfolio-abc123.vercel.app`. Project Settings
   → Domains lets you set a cleaner free one (`cti-portfolio.vercel.app`) if it is available.
5. **Turn on the CMS login** (one time, ~5 minutes):
   - GitHub → Settings → Developer settings → OAuth Apps → New OAuth App.
   - Homepage URL: `https://YOUR-PROJECT.vercel.app`
   - Authorization callback URL: `https://YOUR-PROJECT.vercel.app/api/callback`
   - Copy the Client ID, then "Generate a new client secret".
   - Vercel → your project → Settings → Environment Variables, add:
     `GITHUB_OAUTH_CLIENT_ID`, `GITHUB_OAUTH_CLIENT_SECRET`,
     `SITE_URL=https://YOUR-PROJECT.vercel.app`, `NEXT_PUBLIC_SITE_URL=https://YOUR-PROJECT.vercel.app`
   - Redeploy (Deployments → ⋯ → Redeploy).
6. **Point the CMS at your repo:** already done. `public/admin/config.yml` holds
   `RamprakashRabindran/cti-portfolio` and the live address. The site URL is also the built-in
   default in `lib/site-url.js`, so no environment variables are needed for the public site.
7. **Log in:** open `https://YOUR-PROJECT.vercel.app/admin`, sign in with GitHub, edit, publish.
   Each publish is a commit, so Vercel rebuilds in about a minute.

**Netlify instead?** Also free: import the repo, it detects Next.js, and Decap works with
Netlify Identity + Git Gateway (no OAuth app needed). Use the Netlify subdomain
`your-project.netlify.app` in the same config file.

## Replace before publishing

- `content/site.yml`: `email`, `linkedin`, `github` are placeholders (`ram@example.com`).
- Project and post entries are marked **Placeholder** — rewrite or delete them in the CMS.
- The client project is described as "an enterprise client", deliberately unnamed. Keep client
  names out of a public site.

## Files

```
app/
  layout.jsx            fonts, nav, footer, column rules
  page.jsx              home
  projects/page.jsx     project list with tag filters
  projects/[slug]/      project detail
  skills/page.jsx       skills, grouped by category
  blog/page.jsx         newsletter list with type filters
  blog/[slug]/          post page: byline, advisory detail, What? / Why?
  api/auth, api/callback  GitHub OAuth for the CMS
  sitemap.js, robots.js
components/
  Hero, Marquee, Nav, Footer, Reveal, ScrollProgress, SectionLabel,
  ProjectRow, PostList, PostRow, ProjectExplorer, SkillTile, Logo, MediaFrame
content/
  site.yml              home copy, facts, portrait, contact
  skills.yml            categories and tools, in page order
  projects/*.md         one file per project
  posts/*.md            one file per newsletter post
public/
  admin/index.html      Decap CMS entry
  admin/config.yml      collections and fields
  images/               your photos
lib/
  content.js            reads content/, resolves media paths
  logos.js              tool marks generated from Simple Icons (CC0)
```

## Design notes

- Four colours total: `#FFFFFF` white, `#111111` black, `#FF4A1C` orange, `#0F8A4C` green.
  Secondary text is black at 60%, never a fifth grey.
- Green is semantic only: the availability dot and label, and other live or success states. It
  never appears on headings, links or the orange accent.
- Motion: page transitions, scroll reveals, a rotating word in the headline, a slow capability
  marquee, hover states on rows, and a scroll progress line. All of it respects
  `prefers-reduced-motion`.
- Type: Manrope for everything, JetBrains Mono for small labels only.

## What you fill in, one line each

Open `/admin` (local: `npx decap-server` + `npm run dev`), then work down this list. Every field
below also carries this same line as a hint in the admin panel.

- **Name** (`Site settings`): replace with your full name.
- **Nav wordmark**: replace `.ramprakash` with your own wordmark.
- **Role**: replace with your job title.
- **Location**: replace with your city and country.
- **Greeting line**: replace with your own hello.
- **Intro line / Intro body**: the goofy home intro. Replace with your own joke, or clear both fields to hide it.
- **Headline (before the rotating word)**: replace with your own headline.
- **Rotating words**: replace with your own list.
- **Availability line**: replace with your current status.
- **Opening statement**: replace with one serious sentence about the work.
- **About paragraphs**: replace with your own.
- **Portrait**: upload a 4:5 photo. Until then the labelled placeholder stays.
- **Portrait caption**: replace with where and when the photo was taken.
- **Email**: replace `ram@example.com`.
- **LinkedIn / GitHub / Instagram URL**: replace with your real profiles.
- **Footer note**: replace or clear.
- **Project card screenshot**: upload a 16:9 screenshot to replace the generated cover.
- **Project external link**: paste a GitHub or demo link, or leave it empty.
- **Project PDF attachment**: upload the redacted PDF, or leave it empty.
- **Post byline**: replace with your own, or clear it to use the default.
- **About cards** (`About page`): each card has a title, one line and a picture. Replace the sample
  cards, add as many as you like, and uncheck "Mark as sample card" once a card is real.

## Cover art

Each project card ships with a generated SVG cover in `public/covers/`, drawn from the four colours
and matched to the subject: pipeline nodes for automation, a diamond lattice for IOC enrichment, a
matrix for ATT&CK mapping, stacked sheets for advisory validation, a bar calendar for the daily
brief, and a radar for the exposure lab. They are plain SVG files, so you can open and edit any of
them, or upload a real screenshot over the top. Regenerate them all with
`node scripts/generate-covers.mjs`.
