import puppeteer from 'puppeteer';

(async () => {
  const browser = await puppeteer.launch();
  const page = await browser.newPage();

  page.on('pageerror', err => {
    console.log('Page error:', err.message);
  });

  page.on('console', msg => {
    if (msg.type() === 'error') {
      console.log('Console error:', msg.text());
    }
  });

  try {
    await page.goto('http://localhost:5177/dashboard', { waitUntil: 'networkidle0' });
    console.log('Page loaded');
  } catch (err) {
    console.error('Error navigating:', err);
  }

  await browser.close();
})();
