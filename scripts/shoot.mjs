import puppeteer from 'puppeteer-core';
import fs from 'node:fs';

const outDir = '/downloads';
const base = 'http://localhost:3000';

const browser = await puppeteer.launch({
  executablePath: '/usr/bin/google-chrome',
  headless: 'new',
  args: ['--no-sandbox', '--disable-dev-shm-usage', '--font-render-hinting=none', '--force-color-profile=srgb'],
});

async function capture(path, name, { width = 1440, height = 900, full = true } = {}) {
  const page = await browser.newPage();
  await page.setViewport({ width, height, deviceScaleFactor: 1 });
  await page.goto(base + path, { waitUntil: 'networkidle0', timeout: 60000 });
  await new Promise((r) => setTimeout(r, 1400));

  // scroll through to trigger whileInView reveals, then back to the top
  const total = await page.evaluate(() => document.body.scrollHeight);
  for (let y = 0; y < total; y += Math.round(height * 0.8)) {
    await page.evaluate((top) => window.scrollTo(0, top), y);
    await new Promise((r) => setTimeout(r, 260));
  }
  await page.evaluate(() => window.scrollTo(0, 0));
  await new Promise((r) => setTimeout(r, 900));

  const file = `${outDir}/${name}.png`;
  await page.screenshot({ path: file, fullPage: full });
  const dims = await page.evaluate(() => ({ h: document.body.scrollHeight, w: window.innerWidth }));
  console.log(name, JSON.stringify(dims), fs.existsSync(file) ? 'ok' : 'MISSING');
  await page.close();
}

await capture('/', 'portfolio-home');
await capture('/projects', 'portfolio-projects');
await capture('/skills', 'portfolio-skills');
await capture('/blog', 'portfolio-blog');
await capture('/projects/advisory-automation-pipeline', 'portfolio-project-detail');
await capture('/blog/tib-malaysia-threat-level-waspada', 'portfolio-post');
await capture('/', 'portfolio-home-mobile', { width: 390, height: 844 });

await browser.close();
