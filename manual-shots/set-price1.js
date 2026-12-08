const { open } = require('/root/.claude/skills/playwright-odoo/scripts/odoo_pw.js');
const path = require('path');
const OUT = path.join(__dirname, 'setup', 'img');
const BASE = 'https://eg-tst.mx-erp.com';
(async () => {
  const { browser, page } = await open({ baseUrl: BASE, db: 'eg-tst', company: 'Empire Granite' });
  await page.setViewportSize({ width: 1700, height: 1000 });
  const clean = () => page.evaluate(() => document.querySelectorAll('.o_notification').forEach(e => e.remove()));
  await page.goto(`${BASE}/odoo/action-stone_slab_inventory.action_stone_material/5315`);
  await page.waitForSelector('.o_form_view', { timeout: 20000 }); await page.waitForTimeout(3500); await clean();
  console.log('URL', page.url());
  await page.screenshot({ path: `${OUT}/price-1-top.png`, clip: { x: 0, y: 0, width: 1500, height: 900 } });
  await page.locator('.o_form_sheet_bg').evaluate(e => e.scrollTo(0, 700)).catch(() => {});
  await page.mouse.wheel(0, 700); await page.waitForTimeout(1000);
  await page.screenshot({ path: `${OUT}/price-2-table.png`, clip: { x: 0, y: 0, width: 1500, height: 1000 } });
  await browser.close();
})().catch(e => { console.error('ERR', e.message); process.exit(1); });
