const { open } = require('/root/.claude/skills/playwright-odoo/scripts/odoo_pw.js');
const path = require('path');
const OUT = path.join(__dirname, 'inv', 'img');
const BASE = 'https://eg-tst.mx-erp.com';
(async () => {
  const { browser, page } = await open({ baseUrl: BASE, db: 'eg-tst', company: 'Empire Granite' });
  await page.setViewportSize({ width: 1700, height: 1000 });
  await page.goto(`${BASE}/odoo/action-stock.action_picking_tree_all/3034`); await page.waitForSelector('.o_form_view'); await page.waitForTimeout(2500);
  await page.evaluate(() => document.querySelectorAll('.o_notification').forEach(e => e.remove()));
  // 1) validate without scan -> error
  await page.locator('.o_statusbar_buttons button.btn-primary').first().click();
  await page.waitForTimeout(3000); await page.waitForSelector(".modal", { timeout: 5000 });
  await page.screenshot({ path: `${OUT}/del-scan-error.png`, clip: { x: 300, y: 150, width: 1100, height: 520 } });
  await page.locator('.modal .btn-close, .modal button:has-text("ปิด"), .modal button:has-text("Close")').first().click();
  await page.waitForTimeout(800);
  // 2) scan: open details, type lot name into Scanned Serial
  await page.locator('.o_data_row [name="action_show_details"]').first().click();
  await page.waitForSelector('.modal .o_data_row'); await page.waitForTimeout(1000);
  const cell = page.locator('.modal .o_data_row td[name="scanned_lot_id"]').first();
  await cell.click(); await page.waitForTimeout(500);
  const inp = page.locator('.modal .o_data_row td[name="scanned_lot_id"] input').first();
  await inp.fill("BLK-26-1756-001"); await page.waitForTimeout(1500);
  await page.screenshot({ path: `${OUT}/del-scan-typing.png` });
  await page.locator('.o-autocomplete--dropdown-item').first().click(); await page.waitForTimeout(800);
  await page.locator('.modal .modal-footer button:has-text("บันทึก")').first().click();
  await page.waitForTimeout(1500);
  await page.screenshot({ path: `${OUT}/del-scanned.png`, clip: { x: 0, y: 0, width: 1500, height: 760 } });
  await page.locator('.o_statusbar_buttons button.btn-primary').first().click(); await page.waitForTimeout(4000);
  await page.screenshot({ path: `${OUT}/del-slab-done.png`, clip: { x: 0, y: 0, width: 1500, height: 760 } });
  await browser.close();
})().catch(e => { console.error('ERR', e.message); process.exit(1); });
