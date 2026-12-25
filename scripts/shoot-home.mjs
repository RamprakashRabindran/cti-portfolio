import puppeteer from 'puppeteer-core';
const browser = await puppeteer.launch({
  executablePath: '/usr/bin/google-chrome',
  headless: 'new',
  args: ['--no-sandbox', '--disable-dev-shm-usage', '--font-render-hinting=none', '--force-color-profile=srgb'],
});
const page = await browser.newPage();
await page.setViewport({ width: 1440, height: 900, deviceScaleFactor: 2 });
await page.goto('http://localhost:3000/', { waitUntil: 'networkidle0', timeout: 60000 });
await new Promise((r) => setTimeout(r, 1500));
const total = await page.evaluate(() => document.body.scrollHeight);
for (let y = 0; y < total; y += 700) {
  await page.evaluate((top) => window.scrollTo(0, top), y);
  await new Promise((r) => setTimeout(r, 220));
}
await page.evaluate(() => window.scrollTo(0, 0));
await new Promise((r) => setTimeout(r, 900));
await page.screenshot({ path: '/downloads/portfolio-home-green.png', fullPage: true });
await page.screenshot({ path: '/downloads/portfolio-home-green-top.png', clip: { x: 0, y: 0, width: 1440, height: 1080 } });
console.log('shots done');
await browser.close();
