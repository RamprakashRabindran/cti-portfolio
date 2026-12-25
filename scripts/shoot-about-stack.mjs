import puppeteer from 'puppeteer-core';
const browser = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new', args: ['--no-sandbox', '--disable-dev-shm-usage', '--font-render-hinting=none', '--force-color-profile=srgb'] });

async function run(w, h, tag, fractions) {
  const page = await browser.newPage();
  const errors = [];
  page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text().slice(0, 160)); });
  page.on('pageerror', (e) => errors.push('pageerror: ' + String(e).slice(0, 160)));
  await page.setViewport({ width: w, height: h, deviceScaleFactor: 2, isMobile: w < 600, hasTouch: w < 600 });
  await page.goto('http://localhost:3000/about', { waitUntil: 'domcontentloaded', timeout: 60000 });
  await new Promise((r) => setTimeout(r, 900));
  const geo = await page.evaluate(() => {
    const sec = [...document.querySelectorAll('div')].find((d) => d.style && d.style.height && d.style.height.includes('vh'));
    const r = sec.getBoundingClientRect();
    return { top: r.top + window.scrollY, height: r.height, vh: window.innerHeight, overflow: document.documentElement.scrollWidth - window.innerWidth };
  });
  console.log(tag, JSON.stringify(geo));
  const range = geo.height - geo.vh;
  for (const f of fractions) {
    await page.evaluate((y) => window.scrollTo(0, y), Math.round(geo.top + f * range));
    await new Promise((r) => setTimeout(r, 1200));
    const name = `/downloads/aboutstack-${tag}-f${String(f).replace('.', '_')}.png`;
    await page.screenshot({ path: name });
    console.log('shot', name);
  }
  if (errors.length) console.log(tag, 'CONSOLE:', JSON.stringify(errors.slice(0, 5)));
  await page.close();
}

await run(1440, 1000, '1440', [0, 0.17, 0.333, 0.66, 1]);
await run(390, 844, '390', [0, 0.1, 0.2, 0.6, 1]);
await browser.close();
