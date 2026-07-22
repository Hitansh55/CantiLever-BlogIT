import puppeteer from 'puppeteer';

(async () => {
  const browser = await puppeteer.launch();
  const page = await browser.newPage();
  
  page.on('console', msg => console.log('PAGE LOG:', msg.text()));

  try {
    await page.goto('http://localhost:5173', { waitUntil: 'networkidle0' });
    
    const result = await page.evaluate(async () => {
      try {
        const res = await window.fetch('https://fbjqpecbgdmczpqjajyv.supabase.co/auth/v1/user', {
          headers: {
            apikey: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImZianFwZWNiZ2RtY3pwcWphanl2Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODQ3MzUxNDcsImV4cCI6MjEwMDMxMTE0N30.TlycnK4zDQkN16U189nvrhRcAHOEH_ZAlgoWUZIoCCA'
          }
        });
        return res.status;
      } catch (err) {
        return err.message;
      }
    });
    console.log('FETCH RESULT:', result);
  } catch (err) {
    console.error('PUPPETEER ERROR:', err);
  } finally {
    await browser.close();
  }
})();
