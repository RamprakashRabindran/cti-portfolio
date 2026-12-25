import puppeteer from 'puppeteer-core';
const browser = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new', args: ['--no-sandbox', '--disable-dev-shm-usage', '--font-render-hinting=none', '--force-color-profile=srgb'] });
for (const [w, h, name] of [[1440, 1000, '1440'], [390, 844, '390']]) {
  const page = await browser.newPage();
  await page.setViewport({ width: w, height: h, deviceScaleFactor: 2, isMobile: w < 600, hasTouch: w < 600 });
  await page.goto('http://localhost:3000/skills', { waitUntil: 'networkidle0', timeout: 60000 });
  const total = await page.evaluate(() => document.body.scrollHeight);
  for (let y = 0; y < total; y += 500) { await page.evaluate((t) => window.scrollTo(0, t), y); await new Promise((r) => setTimeout(r, 110)); }
  await page.addStyleTag({ content: 'header{display:none !important}' });
  await new Promise((r) => setTimeout(r, 500));
  const box = await page.evaluate(() => {
    const r = document.getElementById('certifications').getBoundingClientRect();
    return { y: r.top + window.scrollY, h: r.height };
  });
  await page.screenshot({ path: `/downloads/certs-v2-${name}.png`, clip: { x: 0, y: Math.max(0, box.y - 40), width: w, height: Math.min(box.h + 80, 2600) }, captureBeyondViewport: true });
  console.log(name, JSON.stringify(box));
  await page.close();
}
await browser.close();
