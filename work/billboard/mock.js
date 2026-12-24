const { chromium } = require('playwright');
(async () => { const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1600, height: 2000 }, deviceScaleFactor: +process.argv[2] });
 await p.goto('file://' + __dirname + '/src/mockup.html'); await p.waitForTimeout(800); await p.locator('#m').screenshot({ path: process.argv[3], type: 'jpeg', quality: 92 }); await b.close(); })();
