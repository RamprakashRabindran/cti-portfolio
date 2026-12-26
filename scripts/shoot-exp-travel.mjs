import puppeteer from 'puppeteer-core';
const base = process.argv[2] || 'http://localhost:3000';
const tag = process.argv[3] || 'local';
const browser = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new', args: ['--no-sandbox','--disable-dev-shm-usage','--font-render-hinting=none','--force-color-profile=srgb'] });
for (const [w,h,v] of [[1440,1000,'1440'],[390,844,'390']]) {
  const page = await browser.newPage();
  const errs = [];
  page.on('pageerror', e => errs.push(String(e).slice(0,150)));
  await page.setViewport({ width: w, height: h, deviceScaleFactor: 2, isMobile: w<600, hasTouch: w<600 });
  await page.goto(base + '/about', { waitUntil: 'domcontentloaded', timeout: 60000 });
  await new Promise(r=>setTimeout(r,1800));
  const y = await page.evaluate(() => {
    const el = [...document.querySelectorAll('h2')].find(h => /experience/i.test(h.textContent));
    if (!el) return 0;
    const r = el.getBoundingClientRect();
    return Math.max(0, r.top + window.scrollY - 90);
  });
  await page.evaluate((t)=>window.scrollTo(0,t), y);
  await new Promise(r=>setTimeout(r,900));
  // open the second role to show the panel moving
  const rows = await page.$$('[aria-label^="Security Engineer"]');
  if (rows[0]) { await rows[0].hover().catch(()=>{}); await rows[0].click().catch(()=>{}); await new Promise(r=>setTimeout(r,700)); }
  await page.screenshot({ path: `/downloads/${tag}-experience-${v}.png` });
  await page.evaluate((t)=>window.scrollTo(0,t+320), y);
  await new Promise(r=>setTimeout(r,500));
  await page.screenshot({ path: `/downloads/${tag}-experience-${v}-b.png` });

  await page.goto(base + '/travel', { waitUntil: 'domcontentloaded', timeout: 60000 });
  await new Promise(r=>setTimeout(r,1800));
  await page.screenshot({ path: `/downloads/${tag}-travel-${v}.png` });
  const ov = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  console.log(v, 'overflow', ov, errs.length ? JSON.stringify(errs) : '');
  await page.close();
}
await browser.close();
