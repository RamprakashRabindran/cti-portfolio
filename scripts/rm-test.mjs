import puppeteer from 'puppeteer-core';
const browser = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new', args: ['--no-sandbox','--disable-dev-shm-usage'] });
const page = await browser.newPage();
await page.setViewport({ width: 1440, height: 1000, deviceScaleFactor: 1 });
await page.emulateMediaFeatures([{ name: 'prefers-reduced-motion', value: 'reduce' }]);
await page.goto('http://localhost:3000/about', { waitUntil: 'domcontentloaded' });
await new Promise(r=>setTimeout(r,2000));
const out = await page.evaluate(() => ({
  deck: !!document.querySelector('[data-deck]'),
  headings: [...document.querySelectorAll('h2')].map(h => h.textContent.trim()).slice(0,5),
  cards: document.querySelectorAll('article').length,
  overflow: document.documentElement.scrollWidth - window.innerWidth,
}));
console.log(JSON.stringify(out));
await page.screenshot({ path: '/downloads/deck-1440-reduced.png', fullPage: false });
await browser.close();
