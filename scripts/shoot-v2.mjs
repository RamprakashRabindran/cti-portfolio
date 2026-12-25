import puppeteer from 'puppeteer-core';

const base = 'http://localhost:3000';
const browser = await puppeteer.launch({
  executablePath: '/usr/bin/google-chrome',
  headless: 'new',
  args: ['--no-sandbox', '--disable-dev-shm-usage', '--font-render-hinting=none', '--force-color-profile=srgb'],
});

async function shoot(path, name, { clip } = {}) {
  const page = await browser.newPage();
  await page.setViewport({ width: 1440, height: 1000, deviceScaleFactor: 2 });
  await page.goto(base + path, { waitUntil: 'networkidle0', timeout: 60000 });
  await new Promise((r) => setTimeout(r, 1200));
  const total = await page.evaluate(() => document.body.scrollHeight);
  for (let y = 0; y < total; y += 700) {
    await page.evaluate((top) => window.scrollTo(0, top), y);
    await new Promise((r) => setTimeout(r, 200));
  }
  await page.evaluate(() => window.scrollTo(0, 0));
  await new Promise((r) => setTimeout(r, 900));
  await page.screenshot({ path: `/downloads/${name}.png`, fullPage: !clip, ...(clip ? { clip } : {}) });
  console.log(name, 'ok');
  await page.close();
}

await shoot('/', 'v2-home', { clip: { x: 0, y: 0, width: 1440, height: 1100 } });
await shoot('/', 'v2-home-full');
await shoot('/about', 'v2-about');
await shoot('/blog/tib-malaysia-threat-level-waspada', 'v2-post', { clip: { x: 0, y: 0, width: 1440, height: 1250 } });
await shoot('/about', 'v2-about-mobile', { clip: { x: 0, y: 0, width: 390, height: 1100 } });

await browser.close();
