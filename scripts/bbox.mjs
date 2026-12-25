import puppeteer from 'puppeteer-core';
const browser = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new', args: ['--no-sandbox', '--disable-dev-shm-usage'] });
for (const [w, h, name] of [[1440, 1000, 'd'], [390, 844, 'm']]) {
  const page = await browser.newPage();
  await page.setViewport({ width: w, height: h, deviceScaleFactor: 2, isMobile: w < 600, hasTouch: w < 600 });
  await page.goto('http://localhost:3000/skills', { waitUntil: 'networkidle0', timeout: 60000 });
  const total = await page.evaluate(() => document.body.scrollHeight);
  for (let y = 0; y < total; y += 600) { await page.evaluate((t) => window.scrollTo(0, t), y); await new Promise((r) => setTimeout(r, 120)); }
  await new Promise((r) => setTimeout(r, 600));
  const box = await page.evaluate(() => {
    const el = document.getElementById('certifications');
    const r = el.getBoundingClientRect();
    return { y: r.top + window.scrollY, h: r.height, docH: document.body.scrollHeight };
  });
  await page.screenshot({ path: `/downloads/skills-full-${name}.png`, fullPage: true });
  console.log(name, JSON.stringify(box));
  await page.close();
}
await browser.close();
