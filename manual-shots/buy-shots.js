const { open } = require('/root/.claude/skills/playwright-odoo/scripts/odoo_pw.js');
const path = require('path');
const OUT = path.join(__dirname, 'buy', 'img');
const BASE = 'https://eg-tst.mx-erp.com';
(async () => {
  const { browser, page } = await open({ baseUrl: BASE, db: 'eg-tst', company: 'Empire Granite' });
  await page.setViewportSize({ width: 1700, height: 1000 });
  const shot = async (n, h = 1000) => { await page.waitForTimeout(1800); await page.evaluate(() => document.querySelectorAll('.o_notification').forEach(e => e.remove())); await page.screenshot({ path: `${OUT}/${n}.png`, clip: { x: 0, y: 0, width: 1110, height: h } }); console.log('shot', n); };
  await page.goto(`${BASE}/odoo/action-purchase.purchase_form_action/799`); await page.waitForSelector('.o_form_view');
  await shot('po-block');
  await page.goto(`${BASE}/odoo/action-stock.action_picking_tree_all/3033`); await page.waitForSelector('.o_form_view');
  await shot('receipt-block');
  await browser.close();
})().catch(e => { console.error('ERR', e.message); process.exit(1); });
