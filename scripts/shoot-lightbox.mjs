import puppeteer from 'puppeteer-core';
const base = process.argv[2] || 'http://localhost:3000';
const tag = process.argv[3] || 'lb';
const browser = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new', args: ['--no-sandbox','--disable-dev-shm-usage','--font-render-hinting=none','--force-color-profile=srgb'] });
for (const [w,h,v] of [[1440,1000,'1440'],[390,844,'390']]) {
  const page = await browser.newPage();
  const errs = [];
  page.on('pageerror', e => errs.push(String(e).slice(0,160)));
  await page.setViewport({ width: w, height: h, deviceScaleFactor: 2, isMobile: w<600, hasTouch: w<600 });
  await page.goto(base + '/travel', { waitUntil: 'domcontentloaded', timeout: 60000 });
  await new Promise(r=>setTimeout(r,2200));
  const cover = await page.$('button[aria-label^="Open the"][aria-label*="picture full size"]');
  if (!cover) { console.log(v,'no cover button'); }
  else {
    const box = await cover.boundingBox();
    if (w < 600) await page.touchscreen.tap(box.x + box.width/2, box.y + box.height/2);
    else await page.mouse.click(box.x + box.width/2, box.y + box.height/2);
    await new Promise(r=>setTimeout(r,900));
  }
  const openCount = await page.$$eval('[role="dialog"]', els => els.length);
  await page.screenshot({ path: `/downloads/${tag}-trip-${v}.png` });
  await page.keyboard.press('Escape');
  await new Promise(r=>setTimeout(r,600));
  const afterEsc = await page.$$eval('[role="dialog"]', els => els.length);
  // inspiration card
  await page.evaluate(() => {
    const el = document.querySelector('article[role="button"][aria-label^="Open "]');
    if (el) window.scrollTo(0, el.getBoundingClientRect().top + window.scrollY - 160);
  });
  await new Promise(r=>setTimeout(r,1400));
  const card = await page.$('article[role="button"][aria-label^="Open "]');
  if (!card) { console.log(v,'no inspiration card'); }
  else {
    const box = await card.boundingBox();
    const px = box.x + box.width/2, py = box.y + 60;
    if (w < 600) await page.touchscreen.tap(px, py); else await page.mouse.click(px, py);
    await new Promise(r=>setTimeout(r,900));
  }
  const inspOpen = await page.$$eval('[role="dialog"]', els => els.length);
  await page.screenshot({ path: `/downloads/${tag}-insp-${v}.png` });
  // close by tapping the backdrop
  const closes = await page.$$('[role="dialog"] button[aria-label="Close"]');
  const back = closes[closes.length - 1];
  if (back) {
    const box = await back.boundingBox();
    if (w < 600) await page.touchscreen.tap(box.x + box.width/2, box.y + box.height/2);
    else await page.mouse.click(box.x + box.width/2, box.y + box.height/2);
    await new Promise(r=>setTimeout(r,600));
  }
  const afterClose = await page.$$eval('[role="dialog"]', els => els.length);
  // reopen and close by tapping outside the picture
  const again = await page.$('article[role="button"][aria-label^="Open "]');
  if (again) {
    const box = await again.boundingBox();
    const px = box.x + box.width/2, py = box.y + 60;
    if (w < 600) await page.touchscreen.tap(px, py); else await page.mouse.click(px, py);
    await new Promise(r=>setTimeout(r,800));
    if (w < 600) await page.touchscreen.tap(6, h/2); else await page.mouse.click(6, h/2);
    await new Promise(r=>setTimeout(r,600));
  }
  const afterOutside = await page.$$eval('[role="dialog"]', els => els.length);
  console.log(v, 'dialogs', openCount, 'afterEsc', afterEsc, 'insp', inspOpen, 'afterClose', afterClose, 'afterOutside', afterOutside, errs.length?JSON.stringify(errs):'no errors');
  await page.close();
}
await browser.close();
