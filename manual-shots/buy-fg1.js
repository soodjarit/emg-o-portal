const { open } = require('/root/.claude/skills/playwright-odoo/scripts/odoo_pw.js');
const path = require('path');
const OUT = path.join(__dirname, 'buy', 'img');
const BASE = 'https://eg-tst.mx-erp.com';
(async () => {
  const { browser, page } = await open({ baseUrl: BASE, db: 'eg-tst', company: 'Empire Granite' });
  await page.setViewportSize({ width: 1700, height: 1000 });
  const clean = () => page.evaluate(() => document.querySelectorAll('.o_notification').forEach(e => e.remove()));
  await page.goto(`${BASE}/odoo/action-purchase.purchase_rfq/802`); await page.waitForSelector('.o_form_view'); await page.waitForTimeout(3500); await clean();
  await page.screenshot({ path: `${OUT}/fg-po.png`, clip: { x: 0, y: 0, width: 1500, height: 700 } });
  await page.goto(`${BASE}/odoo/action-stock.action_picking_tree_all/3060`); await page.waitForSelector('.o_form_view'); await page.waitForTimeout(3500); await clean();
  await page.screenshot({ path: `${OUT}/fg-receipt-empty.png`, clip: { x: 0, y: 0, width: 1500, height: 800 } });
  console.log('HEAD', (await page.locator('.o_list_renderer thead').first().innerText()).replace(/\n/g, ' | '));
  console.log('ROW', (await page.locator('.o_list_renderer tbody').first().innerText()).replace(/\n/g, ' | ').slice(0, 300));
  console.log('BTN', JSON.stringify(await page.locator('.o_form_statusbar button:visible, .o_cp_buttons button:visible, .o_list_renderer button:visible').allInnerTexts()));
  console.log('OPT', JSON.stringify(await page.locator('.o_optional_columns_dropdown, .o_optional_columns_dropdown_toggle').allInnerTexts()));
  await browser.close();
})().catch(e => { console.error('ERR', e.message); process.exit(1); });
