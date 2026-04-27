import puppeteer from 'puppeteer';

(async () => {
  try {
    const browser = await puppeteer.launch();
    const page = await browser.newPage();
    page.on('console', msg => console.log('LOG:', msg.text()));
    page.on('pageerror', err => console.log('ERR:', err.message));
    
    await page.goto('http://localhost:5173/problems/1', { waitUntil: 'networkidle0' });
    
    console.log("Page loaded. Looking for AI Tutor button...");
    
    // Find all buttons
    const buttons = await page.$$('button');
    let aiButton = null;
    for (const btn of buttons) {
      const text = await page.evaluate(el => el.textContent, btn);
      if (text.includes('AI Tutor')) {
        aiButton = btn;
        break;
      }
    }
    
    if (aiButton) {
      console.log("Found AI Tutor button. Clicking...");
      await aiButton.click();
      await new Promise(r => setTimeout(r, 1000));
      
      console.log("Looking for 'Explain Problem' button...");
      const explainBtns = await page.$$('button');
      let explainBtn = null;
      for (const btn of explainBtns) {
        const text = await page.evaluate(el => el.textContent, btn);
        if (text.includes('Explain Problem')) {
          explainBtn = btn;
          break;
        }
      }
      
      if (explainBtn) {
        console.log("Found Explain Problem button. Clicking...");
        await explainBtn.click();
        await new Promise(r => setTimeout(r, 2000));
      } else {
        console.log("Explain Problem button NOT FOUND. Drawer might not be visible.");
      }
    } else {
      console.log("AI Tutor button NOT FOUND.");
    }
    
    await browser.close();
  } catch (e) {
    console.error("Puppeteer script failed:", e);
  }
})();
