import puppeteer from 'puppeteer-core';
const base = 'http://localhost:3000';
const browser = await puppeteer.launch({
  executablePath: '/usr/bin/google-chrome', headless: 'new',
  args: ['--no-sandbox', '--disable-dev-shm-usage', '--font-render-hinting=none', '--force-color-profile=srgb'],
});
async function shoot(path, name, { width = 1440, height = 1000, clip, scale = 2 } = {}) {
  const page = await browser.newPage();
  await page.setViewport({ width, height, deviceScaleFactor: scale, isMobile: width < 600, hasTouch: width < 600 });
  await page.goto(base + path, { waitUntil: 'networkidle0', timeout: 60000 });
  await new Promise((r) => setTimeout(r, 900));
  const total = await page.evaluate(() => document.body.scrollHeight);
  for (let y = 0; y < total; y += Math.round(height * 0.8)) {
    await page.evaluate((top) => window.scrollTo(0, top), y);
    await new Promise((r) => setTimeout(r, 150));
  }
  await page.evaluate(() => window.scrollTo(0, 0));
  await new Promise((r) => setTimeout(r, 700));
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 1);
  await page.screenshot({ path: `/downloads/${name}.png`, fullPage: !clip, ...(clip ? { clip } : {}) });
  console.log(name, 'overflow-x:', overflow, 'h:', total);
  await page.close();
}
await shoot('/skills', 'v4-skills-1440', { clip: { x: 0, y: 0, width: 1440, height: 1150 } });
await shoot('/skills', 'v4-skills-1440-full');
await shoot('/skills#certifications', 'v4-certs-1440', { clip: { x: 0, y: 0, width: 1440, height: 1150 } });
await shoot('/skills', 'v4-skills-390', { width: 390, height: 844, clip: { x: 0, y: 0, width: 390, height: 844 } });
await shoot('/skills', 'v4-skills-390-full', { width: 390, height: 844 });
await browser.close();
