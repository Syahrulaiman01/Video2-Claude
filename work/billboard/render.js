const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch();
  const [, , scale, png, pdf] = process.argv;
  const p = await b.newPage({ viewport: { width: 1200, height: 2400 }, deviceScaleFactor: +scale });
  await p.goto('file://' + __dirname + '/src/billboard.html'); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(300);
  await p.locator('#board').screenshot({ path: png });
  if (pdf) {  // 1:10 scale artwork (12 in x 24 in): PDF pages cannot exceed 200 in per side
    await p.addStyleTag({ content: '@page { size: 12in 24in; margin: 0 } html, body { width: 1200px; height: 2400px }' });
    await p.pdf({ path: pdf, width: '12in', height: '24in', printBackground: true, scale: 1152 / 1200 / 1 * 1, pageRanges: '1' });
  }
  await b.close();
})();
