const { open } = require('/root/.claude/skills/playwright-odoo/scripts/odoo_pw.js');
const path = require('path');
const OUT = path.join(__dirname, 'buy', 'img');
const BASE = 'https://eg-tst.mx-erp.com';
(async () => {
  const { browser, page } = await open({ baseUrl: BASE, db: 'eg-tst', company: 'Empire Granite' });
  await page.setViewportSize({ width: 1700, height: 1000 });
  await page.goto(`${BASE}/odoo/action-stock.action_picking_tree_all/3033`); await page.waitForSelector('.o_form_view');
  await page.getByText('รายละเอียด', { exact: true }).first().click(); await page.waitForSelector('.modal'); await page.waitForTimeout(1500);
  console.log('HEADERS', await page.locator('.modal th').allInnerTexts());
  console.log('ROWS', await page.locator('.modal .o_data_row').count());
  await page.locator('.modal').screenshot({ path: `${OUT}/receipt-details-empty.png` });
  await browser.close();
})().catch(e => { console.error('ERR', e.message); process.exit(1); });
