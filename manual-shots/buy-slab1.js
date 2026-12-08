const { open } = require('/root/.claude/skills/playwright-odoo/scripts/odoo_pw.js');
const path = require('path');
const OUT = path.join(__dirname, 'buy', 'img');
const BASE = 'https://eg-tst.mx-erp.com';
(async () => {
  const { browser, page } = await open({ baseUrl: BASE, db: 'eg-tst', company: 'Empire Granite' });
  await page.setViewportSize({ width: 1700, height: 1000 });
  const clean = () => page.evaluate(() => document.querySelectorAll('.o_notification').forEach(e => e.remove()));
  await page.goto(`${BASE}/odoo/action-purchase.purchase_rfq/801`); await page.waitForSelector('.o_form_view'); await page.waitForTimeout(3500); await clean();
  await page.screenshot({ path: `${OUT}/slab-po.png`, clip: { x: 0, y: 0, width: 1500, height: 800 } });
  await page.goto(`${BASE}/odoo/action-stock.action_picking_tree_all/3041`); await page.waitForSelector('.o_form_view'); await page.waitForTimeout(3500); await clean();
  await page.screenshot({ path: `${OUT}/slab-receipt-empty.png`, clip: { x: 0, y: 0, width: 1500, height: 900 } });
  const btns = await page.locator('.o_form_statusbar button:visible, .o_cp_buttons button:visible').allInnerTexts();
  console.log('BTNS', btns.join(' | '));
  await browser.close();
})().catch(e => { console.error('ERR', e.message); process.exit(1); });
