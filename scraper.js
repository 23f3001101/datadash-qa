const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  let totalSum = 0;
  const seeds = [7, 8, 9, 10, 11, 12, 13, 14, 15, 16];

  for (const seed of seeds) {
    try {
      const url = `https://sanand0.github.io/tdsdata/js_table/?seed=${seed}`;
      console.log(`Navigating to: ${url}`);
      
      await page.goto(url, { waitUntil: 'networkidle' });
      
      // Wait for at least one table cell to appear (dynamic content check)
      await page.waitForSelector('td', { timeout: 10000 });

      // Extract all numbers from the table cells
      const data = await page.evaluate(() => {
        const cells = Array.from(document.querySelectorAll('td'));
        return cells.map(td => td.innerText.trim());
      });

      let pageSum = 0;
      data.forEach(text => {
        // Remove everything except digits, decimal points, and minus signs
        const cleaned = text.replace(/[^0-9.-]/g, '');
        const num = parseFloat(cleaned);
        if (!isNaN(num)) {
          pageSum += num;
          totalSum += num;
        }
      });
      console.log(`Seed ${seed} sum: ${pageSum}`);
      
    } catch (error) {
      console.error(`Error processing seed ${seed}: ${error.message}`);
    }
  }

  console.log(`\n==================================================`);
  console.log(`FINAL TOTAL SUM: ${totalSum}`);
  console.log(`==================================================\n`);

  await browser.close();
})();
