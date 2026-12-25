# Deploy checklist

Live at **https://cti-portfolio-six.vercel.app**, deployed from
`RamprakashRabindran/cti-portfolio` on `main`. Every push to `main` redeploys.

That address is the built-in default in `lib/site-url.js`, so canonical links, open graph,
`sitemap.xml` and `robots.txt` are all correct with **no environment variables set**. The CMS
config in `public/admin/config.yml` already points at the repo and the live address too.

What is left is optional: the CMS login (step 7 below), which needs a GitHub OAuth app. The
public site needs nothing.

The sections below are kept as the record of how it was set up, and as the path for a rebuild
or a move to a different address.

## What it needs from you

| What | Who | Cost |
| --- | --- | --- |
| A GitHub account, with an empty repo named `cti-portfolio` | you | free |
| A Vercel account, signed in with that GitHub account (Hobby plan) | you | free |
| A GitHub OAuth app, for the CMS login only (optional: the site works without it) | you | free |

No card, no domain, no database. The site itself needs no environment variables at all.
Only the CMS login does.

## The free address, exactly

Vercel gives every deployment a `<project-name>.vercel.app` address automatically, with HTTPS,
on the free Hobby plan. No domain purchase is involved and none is needed.

Two things to know before you pick the name:

- The name comes from the project name, so set the project name to `cti-portfolio` when you
  import the repo. That is the step that decides the address.
- `.vercel.app` addresses are first come, first served and cannot be reserved. If
  `cti-portfolio.vercel.app` is already taken, Vercel adds a suffix. You can change the project
  name later in Settings, which changes the address with it.

Free-tier limits (checked against Vercel's docs on 25 December 2026): 100 GB of fast data
transfer, 1,000,000 function invocations, 200 projects, 4 CPU-hours of active compute per month.
A portfolio uses a rounding error of that. Static sites and blogs are named in Vercel's fair use
guidelines as expected use.

## Steps

1. **Create the GitHub repo.** github.com → New repository → name `cti-portfolio`, empty: no
   README, no .gitignore, no licence.
2. **Push this folder.** Git is already initialised here with one commit on `main`.
   ```bash
   cd cti-portfolio
   git remote add origin https://github.com/YOUR-USERNAME/cti-portfolio.git
   git push -u origin main
   ```
3. **Import it on Vercel.** vercel.com → sign in with GitHub → Add New → Project → pick the
   repo. Framework is detected as Next.js. Do not change the build settings.
4. **Set the project name to `cti-portfolio`** before the first deploy, so the address is the
   clean one.
5. **Deploy.** The first build takes about a minute. The site is live at that point, with every
   page, and the address is yours to share.
6. **Add the two URL variables** (Settings → Environment Variables), then redeploy:
   - `NEXT_PUBLIC_SITE_URL` = `https://YOUR-PROJECT.vercel.app`
   - `SITE_URL` = `https://YOUR-PROJECT.vercel.app`
7. **Turn on the CMS login** (only if you want to edit from your phone or another machine):
   - GitHub → Settings → Developer settings → OAuth Apps → New OAuth App.
   - Homepage URL: `https://YOUR-PROJECT.vercel.app`
   - Authorization callback URL: `https://YOUR-PROJECT.vercel.app/api/callback`
   - Copy the Client ID, generate a Client Secret, and add both in Vercel as
     `GITHUB_OAUTH_CLIENT_ID` and `GITHUB_OAUTH_CLIENT_SECRET`. Redeploy.
   - Edit `public/admin/config.yml`: set `repo` to `YOUR-USERNAME/cti-portfolio`, and the two
     URLs (`base_url` and `site_url`) to your address. Commit and push.
   - Open `https://YOUR-PROJECT.vercel.app/admin` and sign in with GitHub. Every publish is a
     commit, and the site rebuilds in about a minute.

Editing locally, without any of step 7: run `npx decap-server` in one terminal and `npm run dev`
in another, then open http://localhost:3000/admin.

## What breaks if a step is skipped

- **No `NEXT_PUBLIC_SITE_URL`.** The site works, but `sitemap.xml`, `robots.txt`, the canonical
  URL and link previews all say `https://example.com`. Search engines and shared links get the
  wrong address.
- **No `SITE_URL`.** CMS sign-in falls back to whatever origin the request came from. Usually
  fine, occasionally not, so set it.
- **No OAuth variables.** `/admin` opens and then fails at sign-in with "OAuth environment
  variables are not set." The public site is unaffected.
- **`config.yml` left with placeholders.** `/admin` loads but cannot find the repo, so nothing
  saves. The public site is unaffected.
- **No push to GitHub.** There is nothing for Vercel to build.

## What does not break (checked, not assumed)

- **It is not a static export.** The build is standard Next.js 15 output: 20 prerendered pages
  plus two dynamic routes (`/api/auth`, `/api/callback`) that only the CMS uses. Vercel runs
  those as functions; the free tier covers it many times over.
- **Content is read at build time.** All pages are prerendered, so no page reads files at
  request time and there is no filesystem to be missing on the server.
- **No remote images, no database, no runtime secrets.** The four variables above are the
  complete list.
- **Puppeteer is not a build dependency.** It is a dev dependency and it is `puppeteer-core`,
  which never downloads Chrome during install, so the install step stays fast.
- **The admin page needs no build step.** It loads Decap from a CDN, and the `/admin` rewrite in
  `next.config.mjs` works on Vercel.

## The one thing that is untested

The OAuth handshake in `app/api/auth` and `app/api/callback` can only be exercised with real
GitHub credentials, so it is the single piece that gets proven at go-live, not before. If it
fails, the site is still live and unaffected; the fallback is editing content locally, or
switching the CMS to Decap's hosted auth (Decap Turbo) or to Netlify, which has its own
Git Gateway route.

## Netlify instead

Also free, on a `your-project.netlify.app` address. Import the repo, it detects Next.js, and the
CMS uses Netlify Identity plus Git Gateway, which removes the OAuth app step entirely. Same
content, same code, one less thing to authorise.
