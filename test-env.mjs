import puppeteer from 'puppeteer';

(async () => {
  const browser = await puppeteer.launch();
  const page = await browser.newPage();
  
  try {
    await page.goto('http://localhost:5173', { waitUntil: 'networkidle0' });
    
    const result = await page.evaluate(async () => {
      // Find the supabase instance on window if possible, or just look for the failed request
      return "done";
    });
    console.log('FETCH RESULT:', result);
  } catch (err) {
    console.error('PUPPETEER ERROR:', err);
  } finally {
    await browser.close();
  }
})();
