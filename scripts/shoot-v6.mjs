import puppeteer from 'puppeteer-core';

const browser = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new', args: ['--no-sandbox', '--disable-dev-shm-usage', '--font-render-hinting=none', '--force-color-profile=srgb'] });

async function prep(path, w, h) {
  const page = await browser.newPage();
  await page.setViewport({ width: w, height: h, deviceScaleFactor: 2, isMobile: w < 600, hasTouch: w < 600 });
  await page.goto(`http://localhost:3000${path}`, { waitUntil: 'networkidle0', timeout: 60000 });
  const total = await page.evaluate(() => document.body.scrollHeight);
  for (let y = 0; y < total; y += 500) { await page.evaluate((t) => window.scrollTo(0, t), y); await new Promise((r) => setTimeout(r, 110)); }
  await page.evaluate(() => window.scrollTo(0, 0));
  await new Promise((r) => setTimeout(r, 700));
  return page;
}

for (const [w, h, name] of [[1440, 1000, '1440'], [390, 844, '390']]) {
  const page = await prep('/about', w, h);
  const info = await page.evaluate(() => ({ h: document.body.scrollHeight, overflow: document.documentElement.scrollWidth > window.innerWidth }));
  console.log('about', name, JSON.stringify(info));
  await page.addStyleTag({ content: 'header{display:none !important}' });
  await page.screenshot({ path: `/downloads/about-cards-${name}.png`, fullPage: true });
  await page.close();
}

for (const [w, h, name] of [[1440, 1000, '1440'], [390, 844, '390']]) {
  const page = await prep('/skills', w, h);
  const box = await page.evaluate(() => {
    const r = document.getElementById('certifications').getBoundingClientRect();
    return { y: r.top + window.scrollY, h: r.height };
  });
  await page.addStyleTag({ content: 'header{display:none !important}' });
  await page.screenshot({
    path: `/downloads/certs-v2-${name}.png`,
    clip: { x: 0, y: Math.max(0, box.y - 40), width: w, height: Math.min(box.h + 80, 2600) },
    captureBeyondViewport: true,
  });
  console.log('certs', name, JSON.stringify(box));
  await page.close();
}

await browser.close();
