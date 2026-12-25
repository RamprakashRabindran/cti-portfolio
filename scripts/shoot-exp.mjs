import puppeteer from 'puppeteer-core';
const browser = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new', args: ['--no-sandbox', '--disable-dev-shm-usage', '--font-render-hinting=none', '--force-color-profile=srgb'] });
async function shot(url, w, h, path, opts = {}) {
  const page = await browser.newPage();
  await page.setViewport({ width: w, height: h, deviceScaleFactor: 2, isMobile: w < 600, hasTouch: w < 600 });
  await page.goto(url, { waitUntil: 'networkidle0', timeout: 60000 });
  await new Promise((r) => setTimeout(r, 800));
  if (opts.re) {
    const box = await page.evaluate((re) => {
      const el = [...document.querySelectorAll('section, div')].find((n) => new RegExp(re).test(n.innerText || ''));
      const r = el.getBoundingClientRect();
      return { y: r.top + window.scrollY, h: r.height };
    }, opts.re);
    await page.screenshot({ path, clip: { x: 0, y: Math.max(0, box.y + (opts.pad || 0)), width: w, height: Math.min(box.h, opts.maxH || 1200) }, captureBeyondViewport: true });
    console.log(path, JSON.stringify(box));
  } else {
    await page.screenshot({ path });
    console.log(path, JSON.stringify(await page.evaluate(() => ({ overflow: document.documentElement.scrollWidth - window.innerWidth }))));
  }
  await page.close();
}
await shot('http://localhost:3000/about', 1440, 900, '/downloads/exp-about-1440.png');
await shot('http://localhost:3000/about', 390, 844, '/downloads/exp-about-390.png');
await browser.close();
