import puppeteer from 'puppeteer-core';
const browser = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new', args: ['--no-sandbox', '--disable-dev-shm-usage', '--font-render-hinting=none', '--force-color-profile=srgb'] });
const page = await browser.newPage();
await page.setViewport({ width: 1440, height: 1000, deviceScaleFactor: 2 });
await page.goto('http://localhost:3000/skills', { waitUntil: 'networkidle0', timeout: 60000 });
const total = await page.evaluate(() => document.body.scrollHeight);
for (let y = 0; y < total; y += 500) { await page.evaluate((t) => window.scrollTo(0, t), y); await new Promise((r) => setTimeout(r, 110)); }
await page.addStyleTag({ content: 'header{display:none !important}' });
await new Promise((r) => setTimeout(r, 500));
const secs = await page.evaluate(() => [...document.querySelectorAll('main section, section')].map((el) => {
  const r = el.getBoundingClientRect();
  return { top: r.top + window.scrollY, h: r.height, text: el.innerText.slice(0, 40).replace(/\n/g, ' ') };
}));
console.log(JSON.stringify(secs));
const ti = secs.find((s) => /THREAT INTELLIGENCE/.test(s.text));
const fw = secs.find((s) => /FRAMEWORKS AND STANDARDS/.test(s.text));
if (ti) await page.screenshot({ path: '/downloads/skills-ti-1440.png', clip: { x: 0, y: ti.top - 20, width: 1440, height: ti.h + 40 }, captureBeyondViewport: true });
if (fw) await page.screenshot({ path: '/downloads/skills-frameworks-1440.png', clip: { x: 0, y: fw.top - 20, width: 1440, height: fw.h + 40 }, captureBeyondViewport: true });
await browser.close();
