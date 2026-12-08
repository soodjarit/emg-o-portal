const { open } = require('/root/.claude/skills/playwright-odoo/scripts/odoo_pw.js');
const path = require('path');
const OUT = path.join(__dirname, 'sell', 'img');
const BASE = 'https://eg-tst.mx-erp.com';
(async () => {
  const { browser, page } = await open({ baseUrl: BASE, db: 'eg-tst', company: 'Empire Granite' });
  await page.setViewportSize({ width: 1700, height: 1000 });
  await page.locator('.o_switch_company_menu button').click(); await page.waitForTimeout(600);
  await page.locator('.o-dropdown--menu .log_into, .o-dropdown--menu [role=menuitemcheckbox]').filter({ hasText: 'Empire Stone' }).first().locator('.form-check-input, input, .fa-square-o').first().click({ force: true }).catch(async()=>{ await page.locator('.o-dropdown--menu').getByText('Empire Stone').first().click(); });
  await page.waitForTimeout(2500);
  await page.screenshot({ path: `${OUT}/ic-company-switcher.png`, clip: { x: 900, y: 0, width: 800, height: 400 } });
  await page.goto(`${BASE}/odoo/action-sale.action_quotations_with_onboarding/2464?cids=2-3`); await page.waitForSelector('.o_form_view'); await page.waitForTimeout(3000);
  await page.evaluate(() => document.querySelectorAll('.o_notification').forEach(e => e.remove()));
  await page.locator('.o_data_row button:has(.fa-list-alt)').first().click({ force: true }); await page.waitForSelector('.modal .o_form_view'); await page.waitForTimeout(1000);
  await page.locator('.modal').getByText('เพิ่มรายการ').click(); await page.waitForTimeout(800);
  const cell = page.locator('.modal .o_data_row .o_field_widget[name=lot_id] input'); await cell.click(); await cell.fill('ES-DEMO-0001'); await page.waitForTimeout(1500);
  const items = await page.locator('.o-autocomplete--dropdown-item').allTextContents(); console.log('ITEMS', JSON.stringify(items));
  if (!items.length) { await page.screenshot({ path: `${OUT}/ic-none.png` }); await browser.close(); return; }
  await page.locator('.o-autocomplete--dropdown-item').first().click(); await page.waitForTimeout(800);
  await page.locator('.modal-content').last().screenshot({ path: `${OUT}/ic-wizard-picked.png` });
  await page.locator('.modal').getByRole('button', { name: 'ยืนยันการเลือก' }).click(); await page.waitForTimeout(1500);
  await page.screenshot({ path: `${OUT}/ic-so-picked.png`, clip: { x: 0, y: 0, width: 1500, height: 900 } });
  await page.getByRole('button', { name: 'ยืนยัน', exact: true }).first().click(); await page.waitForTimeout(3500);
  if (await page.locator('.modal').count()) { await page.locator('.modal-content').last().screenshot({ path: `${OUT}/ic-confirm-dialog.png` }); await page.locator('.modal').getByRole('button', { name: /Confirm ต่อ/ }).click(); await page.waitForTimeout(3500); }
  await page.evaluate(() => document.querySelectorAll('.o_notification').forEach(e => e.remove()));
  await page.screenshot({ path: `${OUT}/ic-so-confirmed.png`, clip: { x: 0, y: 0, width: 1500, height: 900 } });
  console.log('URL', page.url());
  await browser.close();
})().catch(e => { console.error('ERR', e.message); process.exit(1); });
