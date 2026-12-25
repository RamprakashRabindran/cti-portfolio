import puppeteer from 'puppeteer-core';

const browser = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new', args: ['--no-sandbox', '--disable-dev-shm-usage', '--font-render-hinting=none', '--force-color-profile=srgb'] });

async function open(path, w, h) {
  const page = await browser.newPage();
  await page.setViewport({ width: w, height: h, deviceScaleFactor: 2, isMobile: w < 600, hasTouch: w < 600 });
  await page.goto(`http://localhost:3000${path}`, { waitUntil: 'networkidle0', timeout: 60000 });
  const total = await page.evaluate(() => document.body.scrollHeight);
  for (let y = 0; y < total; y += 500) { await page.evaluate((t) => window.scrollTo(0, t), y); await new Promise((r) => setTimeout(r, 110)); }
  await page.evaluate(() => window.scrollTo(0, 0));
  await new Promise((r) => setTimeout(r, 700));
  return page;
}

// 1. newsletter list, desktop + mobile
let page = await open('/blog', 1440, 1000);
await page.screenshot({ path: '/downloads/nl-1440.png', clip: { x: 0, y: 0, width: 1440, height: 1000 } });
// clicked filter state
const btns = await page.$$('button');
for (const b of btns) { const t = await page.evaluate((el) => el.innerText, b); if (t && t.startsWith('VIA')) { await b.click(); break; } }
await new Promise((r) => setTimeout(r, 700));
await page.screenshot({ path: '/downloads/nl-1440-filtered.png', clip: { x: 0, y: 0, width: 1440, height: 900 } });
await page.close();

page = await open('/blog', 390, 844);
await page.screenshot({ path: '/downloads/nl-390.png', clip: { x: 0, y: 0, width: 390, height: 1000 } });
await page.close();

// 2. VIA post: top (type chip) and the advisory detail + what/why
page = await open('/blog/via-vmware-vcsa-authentication-bypass', 1440, 1000);
await page.screenshot({ path: '/downloads/via-top-1440.png', clip: { x: 0, y: 0, width: 1440, height: 820 } });
const sections = await page.evaluate(() => {
  const list = [...document.querySelectorAll('article > section')].map((el) => {
    const r = el.getBoundingClientRect();
    return { top: r.top + window.scrollY, bottom: r.bottom + window.scrollY, text: el.innerText.slice(0, 40) };
  });
  return list;
});
console.log('sections', JSON.stringify(sections));
if (sections.length) {
  const top = Math.max(0, sections[0].top - 30);
  const bottom = sections[sections.length - 1].bottom + 30;
  await page.screenshot({ path: '/downloads/via-detail-1440.png', clip: { x: 0, y: top, width: 1440, height: bottom - top }, captureBeyondViewport: true });
}
await page.close();

// 3. Vulnerability Assessment post: top chip and the end of the article
page = await open('/blog/va-forty-findings-six-that-mattered', 1440, 1000);
await page.screenshot({ path: '/downloads/va-top-1440.png', clip: { x: 0, y: 0, width: 1440, height: 820 } });
const end = await page.evaluate(() => {
  const art = document.querySelector('article');
  const r = art.getBoundingClientRect();
  return { top: r.top + window.scrollY, bottom: r.bottom + window.scrollY, sections: document.querySelectorAll('article > section').length };
});
console.log('va', JSON.stringify(end));
await page.screenshot({ path: '/downloads/va-end-1440.png', clip: { x: 0, y: Math.max(0, end.bottom - 1250), width: 1440, height: 1250 }, captureBeyondViewport: true });
await page.close();

await browser.close();
