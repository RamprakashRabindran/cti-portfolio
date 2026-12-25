import puppeteer from 'puppeteer-core';
const browser = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new', args: ['--no-sandbox', '--disable-dev-shm-usage', '--font-render-hinting=none', '--force-color-profile=srgb'] });
// About full page, desktop, header hidden
let page = await browser.newPage();
await page.setViewport({ width: 1440, height: 1000, deviceScaleFactor: 1.5 });
await page.goto('http://localhost:3000/about', { waitUntil: 'networkidle0', timeout: 60000 });
const total = await page.evaluate(() => document.body.scrollHeight);
for (let y = 0; y < total; y += 500) { await page.evaluate((t) => window.scrollTo(0, t), y); await new Promise((r) => setTimeout(r, 100)); }
await page.evaluate(() => window.scrollTo(0, 0));
await new Promise((r) => setTimeout(r, 600));
await page.addStyleTag({ content: 'header{display:none !important}' });
await page.screenshot({ path: '/downloads/about-rs-1440.png', fullPage: true });
console.log('about', total);
await page.close();
// Skills: two crops, groups 01-02 and 06-10
page = await browser.newPage();
await page.setViewport({ width: 1440, height: 1000, deviceScaleFactor: 1.5 });
await page.goto('http://localhost:3000/skills', { waitUntil: 'networkidle0', timeout: 60000 });
const t2 = await page.evaluate(() => document.body.scrollHeight);
for (let y = 0; y < t2; y += 500) { await page.evaluate((t) => window.scrollTo(0, t), y); await new Promise((r) => setTimeout(r, 90)); }
await new Promise((r) => setTimeout(r, 500));
await page.addStyleTag({ content: 'header{display:none !important}' });
const secs = await page.evaluate(() => [...document.querySelectorAll('section')].map((el) => { const r = el.getBoundingClientRect(); return { top: r.top + window.scrollY, h: r.height, t: el.innerText.slice(0, 30).replace(/\n/g, ' ') }; }));
const pick = (re) => secs.find((s) => re.test(s.t));
const a = pick(/THREAT INTELLIGENCE/), b = pick(/DEFENSIVE ENGINEERING/), c = pick(/FRAMEWORKS AND STANDARDS/);
if (a) await page.screenshot({ path: '/downloads/skills-rs-a.png', clip: { x: 0, y: a.top - 20, width: 1440, height: 430 }, captureBeyondViewport: true });
if (b) await page.screenshot({ path: '/downloads/skills-rs-b.png', clip: { x: 0, y: b.top - 20, width: 1440, height: (c ? c.top + c.h : b.top + 500) - b.top + 40 }, captureBeyondViewport: true });
console.log('skills sections', JSON.stringify(secs.map(s => s.t)));
await browser.close();
