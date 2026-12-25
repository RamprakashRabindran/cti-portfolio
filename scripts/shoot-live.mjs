import puppeteer from 'puppeteer-core';

const browser = await puppeteer.launch({
  executablePath: '/usr/bin/google-chrome',
  headless: 'new',
  args: ['--no-sandbox', '--disable-dev-shm-usage', '--font-render-hinting=none', '--force-color-profile=srgb'],
});

async function run(w, h, tag) {
  const page = await browser.newPage();
  const errors = [];
  page.on('console', (m) => {
    if (m.type() === 'error') errors.push(m.text().slice(0, 200));
  });
  page.on('pageerror', (e) => errors.push('pageerror: ' + String(e).slice(0, 200)));
  await page.setViewport({ width: w, height: h, deviceScaleFactor: 2, isMobile: w < 600, hasTouch: w < 600 });
  await page.goto('https://cti-portfolio-six.vercel.app/about?cb=live', { waitUntil: 'domcontentloaded', timeout: 60000 });
  await new Promise((r) => setTimeout(r, 1200));

  const geo = await page.evaluate(() => {
    const sec = document.querySelector('[data-deck]');
    const r = sec.getBoundingClientRect();
    return {
      top: r.top + window.scrollY,
      height: r.height,
      vh: window.innerHeight,
      overflow: document.documentElement.scrollWidth - window.innerWidth,
    };
  });
  console.log(tag, JSON.stringify(geo));

  const range = geo.height - geo.vh;
  const at = (f) => Math.round(geo.top + f * range);

  const shoot = async (name) => {
    const file = `/downloads/live-${tag}-${name}.png`;
    await page.screenshot({ path: file });
    console.log('shot', file);
  };

  // 1. at rest
  await page.evaluate((y) => window.scrollTo(0, y), at(0));
  await new Promise((r) => setTimeout(r, 1400));
  await shoot('rest');

  // 2. mid-cycle: settle on step 4, then nudge to 4.5 and catch the card in flight
  await page.evaluate((y) => window.scrollTo(0, y), at(4 / 14));
  await new Promise((r) => setTimeout(r, 1200));
  await page.evaluate((y) => window.scrollTo(0, y), at(4.5 / 14));
  await new Promise((r) => setTimeout(r, 110));
  await shoot('mid');

  // 3. settled card further along, showing its year label
  await page.evaluate((y) => window.scrollTo(0, y), at(9 / 14));
  await new Promise((r) => setTimeout(r, 1400));
  await shoot('settled');

  const state = await page.evaluate(() => {
    const sec = document.querySelector('[data-deck]');
    return { index: sec.getAttribute('data-deck-index'), overflow: document.documentElement.scrollWidth - window.innerWidth };
  });
  console.log(tag, 'state', JSON.stringify(state));
  if (errors.length) console.log(tag, 'CONSOLE:', JSON.stringify(errors.slice(0, 6)));
  await page.close();
}

await run(1440, 1000, '1440');
await run(390, 844, '390');
await browser.close();
