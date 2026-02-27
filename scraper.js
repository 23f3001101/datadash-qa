const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  let totalSum = 0;
  const seeds = [7, 8, 9, 10, 11, 12, 13, 14, 15, 16];

  for (const seed of seeds) {
    try {
      await page.goto(`https://sanand0.github.io/tdsdata/scraped_data/${seed}.html`);
      // Find all cells (td) in the tables
      const cells = await page.locator('td').allInnerTexts();
      
      cells.forEach(text => {
        // Clean text (remove commas) and parse to number
        const num = parseFloat(text.replace(/,/g, ''));
        if (!isNaN(num)) {
          totalSum += num;
        }
      });
      console.log(`Processed seed ${seed}`);
    } catch (error) {
      console.error(`Error on seed ${seed}:`, error);
    }
  }

  console.log(`--------------------------------------------------`);
  console.log(`TOTAL SUM: ${totalSum}`);
  console.log(`--------------------------------------------------`);
  
  await browser.close();
})();
