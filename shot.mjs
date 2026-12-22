import { chromium } from 'playwright';
const base = 'http://localhost:3000';
const browser = await chromium.launch();
for (const [name, path] of [['journal','/journal'],['size-guide','/size-guide'],['article','/journal/build-a-capsule-wardrobe']]) {
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 1000 }, deviceScaleFactor: 2 });
  const page = await ctx.newPage();
  await page.goto(base + path, { waitUntil: 'networkidle', timeout: 45000 }).catch(()=>{});
  await page.waitForTimeout(2200);
  await page.screenshot({ path: `/tmp/shots/${name}.png` });
  console.log('shot', name);
  await ctx.close();
}
await browser.close();
