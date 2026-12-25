import puppeteer from 'puppeteer-core';
const browser = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new', args: ['--no-sandbox', '--disable-dev-shm-usage', '--font-render-hinting=none', '--force-color-profile=srgb'] });

async function shoot(url, w, h, name, clip) {
  const page = await browser.newPage();
  await page.setViewport({ width: w, height: h, deviceScaleFactor: 2, isMobile: w < 600, hasTouch: w < 600 });
  await page.goto(url, { waitUntil: 'networkidle0', timeout: 60000 });
  await new Promise((r) => setTimeout(r, 900));
  if (clip) {
    const box = await page.evaluate((sel) => {
      const el = [...document.querySelectorAll('section, header')].find((n) => new RegExp(sel).test(n.innerText || ''));
      if (!el) return null;
      const r = el.getBoundingClientRect();
      return { y: r.top + window.scrollY, h: r.height };
    }, clip);
    if (box) {
      await page.screenshot({ path: name, clip: { x: 0, y: Math.max(0, box.y - 10), width: w, height: Math.min(box.h + 40, 2200) }, captureBeyondViewport: true });
      console.log(name, JSON.stringify(box));
      await page.close();
      return;
    }
  }
  await page.screenshot({ path: name });
  console.log(name, 'viewport');
  await page.close();
}

await shoot('http://localhost:3000/', 1440, 1000, '/downloads/beige-home-1440.png');
await shoot('http://localhost:3000/', 390, 844, '/downloads/beige-home-390.png');
await shoot('http://localhost:3000/about', 1440, 1000, '/downloads/beige-about-1440.png');
await shoot('http://localhost:3000/about', 390, 844, '/downloads/beige-about-390.png');
await shoot('http://localhost:3000/about', 1440, 1000, '/downloads/beige-about-cards-1440.png', 'HIGH SCHOOL');
await shoot('http://localhost:3000/about', 390, 844, '/downloads/beige-about-cards-390.png', 'HIGH SCHOOL');
await browser.close();
