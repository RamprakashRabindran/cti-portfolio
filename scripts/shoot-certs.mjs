import puppeteer from 'puppeteer-core';
const browser = await puppeteer.launch({
  executablePath: '/usr/bin/google-chrome', headless: 'new',
  args: ['--no-sandbox', '--disable-dev-shm-usage', '--font-render-hinting=none', '--force-color-profile=srgb'],
});
async function shot(width, height, name) {
  const page = await browser.newPage();
  await page.setViewport({ width, height, deviceScaleFactor: 2, isMobile: width < 600, hasTouch: width < 600 });
  await page.goto('http://localhost:3000/skills', { waitUntil: 'networkidle0', timeout: 60000 });
  const el = await page.$('#certifications');
  await el.scrollIntoView();
  await new Promise((r) => setTimeout(r, 1200));
  await el.screenshot({ path: `/downloads/${name}.png` });
  console.log(name, 'ok');
  await page.close();
}
await shot(1440, 1000, 'v4-certs-section-1440');
await shot(390, 844, 'v4-certs-section-390');
await browser.close();
