import puppeteer from 'puppeteer';

(async () => {
  const browser = await puppeteer.launch();
  const page = await browser.newPage();
  
  page.on('console', msg => console.log('PAGE LOG:', msg.text()));
  page.on('pageerror', error => console.log('PAGE ERROR:', error.message));

  try {
    await page.goto('http://localhost:5173/auth', { waitUntil: 'networkidle0' });
    
    // Type in email and password
    await page.type('input[type="email"]', 'test@example.com');
    await page.type('input[type="password"]', 'password123');
    
    // Click submit
    await page.click('button[type="submit"]');
    
    // Wait a bit for response
    await new Promise(r => setTimeout(r, 3000));
    
  } catch (err) {
    console.error('PUPPETEER ERROR:', err);
  } finally {
    await browser.close();
  }
})();
