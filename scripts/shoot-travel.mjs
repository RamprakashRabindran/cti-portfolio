import puppeteer from 'puppeteer-core';
const browser = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new', args: ['--no-sandbox', '--disable-dev-shm-usage', '--font-render-hinting=none', '--force-color-profile=srgb'] });

async function shot(w, h, name, ks) {
  const page = await browser.newPage();
  await page.setViewport({ width: w, height: h, deviceScaleFactor: 2, isMobile: w < 600, hasTouch: w < 600 });
  await page.goto('http://localhost:3000/travel', { waitUntil: 'networkidle0', timeout: 60000 });
  await new Promise((r) => setTimeout(r, 900));
  const geo = await page.evaluate(() => {
    const sec = document.querySelector('div[style*="vh"]');
    const r = sec.getBoundingClientRect();
    return {
      top: r.top + window.scrollY,
      height: r.height,
      vh: window.innerHeight,
      overflow: document.documentElement.scrollWidth - window.innerWidth,
      navOverflow: (() => { const n = document.querySelector('nav[aria-label="Main"]'); return n ? Math.round(n.getBoundingClientRect().right) - window.innerWidth : null; })(),
    };
  });
  console.log(name, JSON.stringify(geo));
  for (const k of ks) {
    const range = geo.height - geo.vh;
    const y = Math.round(geo.top + k * range);
    await page.evaluate((t) => window.scrollTo(0, t), y);
    await new Promise((r) => setTimeout(r, 900));
    await page.screenshot({ path: `/downloads/travel-${name}-k${String(k).replace('.', '_')}.png` });
  }
  await page.close();
}

await shot(1440, 1000, "1440", [0, 0.06, 0.1, 0.3]);
await shot(390, 844, "390", [0, 0.06, 0.1]);

// inspiration section, desktop + mobile
for (const [w, h, name] of [[1440, 1000, '1440'], [390, 844, '390']]) {
  const page = await browser.newPage();
  await page.setViewport({ width: w, height: h, deviceScaleFactor: 2, isMobile: w < 600, hasTouch: w < 600 });
  await page.goto('http://localhost:3000/travel', { waitUntil: 'networkidle0', timeout: 60000 });
  const total = await page.evaluate(() => document.body.scrollHeight);
  for (let y = 0; y < total; y += 600) { await page.evaluate((t) => window.scrollTo(0, t), y); await new Promise((r) => setTimeout(r, 90)); }
  await new Promise((r) => setTimeout(r, 500));
  const box = await page.evaluate(() => {
    const sec = [...document.querySelectorAll('section')].find((el) => /INSPIRATION/i.test(el.innerText));
    const r = sec.getBoundingClientRect();
    return { y: r.top + window.scrollY, h: r.height };
  });
  await page.addStyleTag({ content: 'header{display:none !important}' });
  await page.screenshot({ path: `/downloads/travel-insp-${name}.png`, clip: { x: 0, y: Math.max(0, box.y - 30), width: w, height: Math.min(box.h + 90, 2400) }, captureBeyondViewport: true });
  console.log('insp', name, JSON.stringify(box));
  await page.close();
}
await browser.close();
