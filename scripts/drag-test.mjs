import puppeteer from 'puppeteer-core';
const browser = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new', args: ['--no-sandbox','--disable-dev-shm-usage'] });
const page = await browser.newPage();
await page.setViewport({ width: 1440, height: 1000, deviceScaleFactor: 1 });
await page.goto('http://localhost:3000/about', { waitUntil: 'domcontentloaded' });
await new Promise(r=>setTimeout(r,2500));
const read = () => page.evaluate(() => document.querySelector('[data-deck]').getAttribute('data-deck-index'));
const pos = await page.evaluate(() => {
  const d = document.querySelector('[data-deck]');
  const r = d.getBoundingClientRect();
  window.scrollTo(0, r.top + window.scrollY);
  return true;
});
await new Promise(r=>setTimeout(r,900));
const box = await page.evaluate(() => {
  const card = document.querySelector('[data-deck] [tabindex="0"] div div div');
  const r = card.getBoundingClientRect();
  return { x: Math.round(r.left + r.width/2), y: Math.round(r.top + r.height/2) };
});
console.log('start index', await read(), 'card centre', JSON.stringify(box));
async function flick(dx) {
  await page.mouse.move(box.x, box.y);
  await page.mouse.down();
  for (let i=1;i<=6;i++) { await page.mouse.move(box.x + (dx*i)/6, box.y); await new Promise(r=>setTimeout(r,12)); }
  await page.mouse.up();
  await new Promise(r=>setTimeout(r,900));
}
await flick(-140);
console.log('after flick left ->', await read());
await flick(-140);
console.log('after flick left ->', await read());
await flick(160);
console.log('after flick right->', await read());
// keyboard
await page.focus('[data-deck] [tabindex="0"]');
await page.keyboard.press('ArrowRight');
await new Promise(r=>setTimeout(r,900));
console.log('after ArrowRight ->', await read());
const hint = await page.evaluate(() => {
  const p = [...document.querySelectorAll('[data-deck] p')].find(p => /cycle/i.test(p.textContent));
  return p ? getComputedStyle(p).opacity : 'missing';
});
console.log('hint opacity after interaction', hint);
await browser.close();
