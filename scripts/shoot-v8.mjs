import puppeteer from 'puppeteer-core';
const browser = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new', args: ['--no-sandbox', '--disable-dev-shm-usage', '--font-render-hinting=none', '--force-color-profile=srgb'] });
let page = await browser.newPage();
await page.setViewport({ width: 1440, height: 1000, deviceScaleFactor: 2 });
await page.goto('http://localhost:3000/skills', { waitUntil: 'networkidle0', timeout: 60000 });
await new Promise((r) => setTimeout(r, 800));
await page.addStyleTag({ content: 'header{display:none !important}' });
const ti = await page.evaluate(() => { const s=[...document.querySelectorAll('section')].find(el=>/THREAT INTELLIGENCE/.test(el.innerText)); const r=s.getBoundingClientRect(); return { top: r.top + window.scrollY, h: r.height }; });
await page.screenshot({ path: '/downloads/skills-ti-1440.png', clip: { x: 0, y: ti.top - 20, width: 1440, height: ti.h + 40 }, captureBeyondViewport: true });
await page.close();

page = await browser.newPage();
await page.setViewport({ width: 390, height: 844, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
await page.goto('http://localhost:3000/about', { waitUntil: 'networkidle0', timeout: 60000 });
const total = await page.evaluate(() => document.body.scrollHeight);
for (let y = 0; y < total; y += 500) { await page.evaluate((t) => window.scrollTo(0, t), y); await new Promise((r) => setTimeout(r, 100)); }
await page.evaluate(() => window.scrollTo(0, 0));
await new Promise((r) => setTimeout(r, 600));
await page.addStyleTag({ content: 'header{display:none !important}' });
await page.screenshot({ path: '/downloads/about-390-part1.png', clip: { x: 0, y: 0, width: 390, height: 2600 }, captureBeyondViewport: true });
await page.screenshot({ path: '/downloads/about-390-part2.png', clip: { x: 0, y: 2600, width: 390, height: 3000 }, captureBeyondViewport: true });
console.log('done', total);
await browser.close();
