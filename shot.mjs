import { chromium } from 'playwright';
const base = 'http://localhost:3000';
const browser = await chromium.launch();
async function go(path, width, y) {
  const ctx = await browser.newContext({ viewport: { width, height: 1000 }, deviceScaleFactor: 2 });
  const page = await ctx.newPage();
  await page.goto(base + path, { waitUntil: 'networkidle', timeout: 45000 }).catch(()=>{});
  await page.waitForTimeout(2200);
  if (y) { await page.evaluate((yy)=>window.scrollTo(0,yy), y); await page.waitForTimeout(900); }
  const name = path === '/' ? (y?'home-story':'home') : path.replace(/\//g,'_');
  await page.screenshot({ path: `/tmp/shots/${name}.png` });
  console.log('shot', name);
  await ctx.close();
}
await go('/', 1440, 2900);
await go('/collections', 1440, 0);
await browser.close();
