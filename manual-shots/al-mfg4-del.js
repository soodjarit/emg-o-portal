const { open } = require('/root/.claude/skills/playwright-odoo/scripts/odoo_pw.js');
const path = require('path');
const OUT = path.join(__dirname, 'mfg', 'img');
const BASE = 'https://eg-tst.mx-erp.com';
(async () => {
  const { browser, page } = await open({ baseUrl: BASE, db: 'eg-tst', company: 'Empire Granite' });
  page.setDefaultTimeout(15000);
  await page.setViewportSize({ width: 1700, height: 1000 });
  const clean = () => page.evaluate(() => document.querySelectorAll('.o_notification').forEach(e => e.remove()));
  await page.goto(`${BASE}/odoo/action-stock.action_picking_tree_all/3073`); await page.waitForSelector('.o_form_view'); await page.waitForTimeout(3500); await clean();
  await page.screenshot({ path: `${OUT}/del-1-before.png`, clip: { x: 0, y: 0, width: 1500, height: 800 } });
  await page.locator('button[name="button_validate"]:visible').first().click(); await page.waitForTimeout(3500);
  console.log('NOSCAN', await page.locator('.modal').count() ? (await page.locator('.modal-body').last().innerText()).replace(/\n/g,' ').slice(0,300) : 'NO MODAL');
  await page.screenshot({ path: `${OUT}/del-2-noscan.png`, clip: { x: 300, y: 150, width: 1100, height: 520 } });
  await page.locator('.modal button:has-text("ปิด"), .modal .btn-close').first().click(); await page.waitForTimeout(800);
  await page.locator('.o_data_row [name="action_show_details"]').first().click();
  await page.waitForSelector('.modal .o_data_row'); await page.waitForTimeout(1200);
  const n = await page.locator('.modal .o_data_row').count(); console.log('ROWS', n);
  for (let i = 0; i < n; i++) {
    const row = page.locator('.modal .o_data_row').nth(i);
    const lot = ['CFG-0005','CFG-0006'][i]; console.log('LOT', i, lot);
    await row.locator('td[name="scanned_lot_id"]').click(); await page.waitForTimeout(500);
    const inp = page.locator('.modal .o_data_row').nth(i).locator('td[name="scanned_lot_id"] input').first();
    await inp.fill(lot); await page.waitForTimeout(1500);
    if (i === 0) await page.screenshot({ path: `${OUT}/del-scan-typing.png` });
    await page.locator('.o-autocomplete--dropdown-item').first().click(); await page.waitForTimeout(800);
  }
  await page.screenshot({ path: `${OUT}/del-scan-both.png` });
  await page.locator('.modal .modal-footer button:has-text("บันทึก")').first().click(); await page.waitForTimeout(1500);
  await page.locator('.o_statusbar_buttons button.btn-primary').first().click(); await page.waitForTimeout(4500);
  while (await page.locator('.modal').count()) { console.log('MODAL', (await page.locator('.modal-body').last().innerText()).replace(/\n/g,' ').slice(0,300)); await page.locator('.modal footer button.btn-primary').first().click(); await page.waitForTimeout(3500); }
  await clean();
  await page.screenshot({ path: `${OUT}/del-3-done.png`, clip: { x: 0, y: 0, width: 1500, height: 800 } });
  console.log('STATE', (await page.locator('.o_statusbar_status .o_arrow_button.o_arrow_button_current').allInnerTexts()).join('|'));
  await browser.close();
})().catch(e => { console.error('ERR', e.message.slice(0, 400)); process.exit(1); });
