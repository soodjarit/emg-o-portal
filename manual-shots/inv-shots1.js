const { open } = require('/root/.claude/skills/playwright-odoo/scripts/odoo_pw.js');
const path = require('path');
const fs = require('fs');
const OUT = path.join(__dirname, 'inv', 'img');
fs.mkdirSync(OUT, { recursive: true });
const BASE = 'https://eg-tst.mx-erp.com';
(async () => {
  const { browser, page } = await open({ baseUrl: BASE, db: 'eg-tst', company: 'Empire Granite' });
  await page.setViewportSize({ width: 1700, height: 1000 });
  await page.goto(`${BASE}/odoo/action-stock.action_picking_tree_all/3022`); await page.waitForSelector('.o_form_view'); await page.waitForTimeout(2500);
  await page.evaluate(() => document.querySelectorAll('.o_notification').forEach(e => e.remove()));
  await page.screenshot({ path: `${OUT}/del-form.png`, clip: { x: 0, y: 0, width: 1500, height: 760 } });
  // open Details of the first move line
  const btn = page.locator('.o_data_row button[name="action_show_details"], .o_data_row .o_optional_columns_dropdown_toggle').first();
  const det = page.locator('.o_data_row [name="action_show_details"]').first();
  if (await det.count()) { await det.click(); await page.waitForSelector('.modal', { timeout: 8000 }); await page.waitForTimeout(1500);
    await page.screenshot({ path: `${OUT}/del-details.png` }); }
  else console.log('NO DETAILS BTN');
  await browser.close();
})().catch(e => { console.error('ERR', e.message); process.exit(1); });
