const { open } = require('/root/.claude/skills/playwright-odoo/scripts/odoo_pw.js');
const path = require('path');
const OUT = path.join(__dirname, 'setup', 'img');
const BASE = 'https://eg-tst.mx-erp.com';
(async () => {
  const { browser, page } = await open({ baseUrl: BASE, db: 'eg-tst', company: 'Empire Granite' });
  await page.setViewportSize({ width: 1700, height: 1000 });
  const clean = () => page.evaluate(() => document.querySelectorAll('.o_notification').forEach(e => e.remove()));
  await page.goto(`${BASE}/odoo/action-product.product_pricelist_action2`); await page.waitForSelector('.o_list_view', { timeout: 20000 }); await page.waitForTimeout(2500); await clean();
  await page.screenshot({ path: `${OUT}/pl-list.png`, clip: { x: 0, y: 0, width: 1500, height: 450 } });
  await page.goto(`${BASE}/odoo/action-product.product_pricelist_action2/4`); await page.waitForSelector('.o_form_view'); await page.waitForTimeout(3000); await clean();
  await page.screenshot({ path: `${OUT}/pl-vip.png`, clip: { x: 0, y: 0, width: 1500, height: 600 } });
  await page.goto(`${BASE}/odoo/action-product.product_pricelist_action2/5`); await page.waitForSelector('.o_form_view'); await page.waitForTimeout(3000); await clean();
  await page.screenshot({ path: `${OUT}/pl-fixed.png`, clip: { x: 0, y: 0, width: 1500, height: 600 } });
  await browser.close();
})().catch(e => { console.error('ERR', e.message); process.exit(1); });
