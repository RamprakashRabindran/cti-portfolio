import puppeteer from 'puppeteer-core';
const browser = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new', args: ['--no-sandbox','--disable-dev-shm-usage'] });
const page = await browser.newPage();
const reqs = [];
page.on('response', (r) => { const u = r.url(); if (u.includes('cti-portfolio-six')) reqs.push(r.status() + ' ' + u.replace('https://cti-portfolio-six.vercel.app','')); });
await page.goto('https://cti-portfolio-six.vercel.app/admin', { waitUntil: 'networkidle2', timeout: 60000 });
await new Promise(r=>setTimeout(r,2000));
console.log(reqs.join('\n'));
await browser.close();
