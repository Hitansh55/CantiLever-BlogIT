import puppeteer from 'puppeteer';

(async () => {
  const browser = await puppeteer.launch();
  const page = await browser.newPage();
  
  page.on('console', msg => console.log('PAGE LOG:', msg.text()));

  try {
    await page.goto('http://localhost:5173/auth', { waitUntil: 'networkidle0' });
    
    // Check what supabase URL is being used by inspecting network requests
    await page.setRequestInterception(true);
    page.on('request', request => {
      if (request.url().includes('supabase')) {
        console.log('SUPABASE REQUEST:', request.url());
      }
      request.continue();
    });

    await page.type('input[type="email"]', 'test@example.com');
    await page.type('input[type="password"]', 'password123');
    await page.click('button[type="submit"]');
    
    await new Promise(r => setTimeout(r, 2000));
    
  } catch (err) {
    console.error('PUPPETEER ERROR:', err);
  } finally {
    await browser.close();
  }
})();
