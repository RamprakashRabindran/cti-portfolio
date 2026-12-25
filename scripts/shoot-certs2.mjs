import puppeteer from 'puppeteer-core';
const browser = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new', args: ['--no-sandbox', '--disable-dev-shm-usage', '--font-render-hinting=none', '--force-color-profile=srgb'] });
for (const [w, h, name] of [[1440, 1000, '1440'], [390, 844, '390']]) {
  const page = await browser.newPage();
  await page.setViewport({ width: w, height: h, deviceScaleFactor: 2, isMobile: w < 600, hasTouch: w < 600 });
  await page.goto('http://localhost:3000/skills', { waitUntil: 'networkidle0', timeout: 60000 });
  const total = await page.evaluate(() => document.body.scrollHeight);
  for (let y = 0; y < total; y += 600) { await page.evaluate((t) => window.scrollTo(0, t), y); await new Promise((r) => setTimeout(r, 120)); }
  await new Promise((r) => setTimeout(r, 600));
  await page.addStyleTag({ content: 'header{display:none !important}' });
  const box = await page.evaluate(() => {
    const r = document.getElementById('certifications').getBoundingClientRect();
    return { y: r.top + window.scrollY, h: r.height };
  });
  const clip = { x: 0, y: Math.max(0, box.y - 40), width: w, height: Math.min(box.h + 80, 2600) };
  await page.screenshot({ path: `/downloads/certs-clean-${name}.png`, clip, captureBeyondViewport: true });
  console.log(name, 'ok', JSON.stringify(clip));
  await page.close();
}
await browser.close();
