// Re-capture the SELL-line (sale of slabs) manual screenshots. Mutates the sample SO on eg-tst (selects a slab, confirms),
// so it only works once per sample SO: SO id SLABSO must be a draft with one serial-slab line (see q4/q6 setup in the design doc).
// Usage: ODOO_CREDS_FILE=<creds.json> node sell-shots.js [name ...]
const { open } = require('/root/.claude/skills/playwright-odoo/scripts/odoo_pw.js');
const fs = require('fs'), path = require('path');
const OUT = path.join(__dirname, 'sell', 'img'); fs.mkdirSync(OUT, { recursive: true });
const BASE = 'https://eg-tst.mx-erp.com', SLABSO = 2458;
const want = new Set(process.argv.slice(2)); const on = (n) => !want.size || want.has(n);
(async () => {
  const { browser, page } = await open({ baseUrl: BASE, db: 'eg-tst', company: 'Empire Granite' });
  await page.setViewportSize({ width: 1700, height: 1000 });
  const shot = async (n, target) => {
    await page.waitForTimeout(1200);
    await page.evaluate(() => document.querySelectorAll('.o_notification').forEach(e => e.remove()));
    if (target === 'modal') await page.locator('.modal-content').last().screenshot({ path: `${OUT}/${n}.png` });
    else await page.screenshot({ path: `${OUT}/${n}.png`, clip: { x: 0, y: 0, width: 1110, height: 1000 } });  // chatter cropped
    console.log('shot', n);
  };
  await page.goto(`${BASE}/odoo/action-sale.action_quotations_with_onboarding/${SLABSO}`); await page.waitForSelector('.o_form_view');
  await shot('slab-line');
  await page.locator('.o_data_row button:has(.fa-list-alt)').first().click({ force: true }); await page.waitForSelector('.modal .o_form_view');
  await shot('slab-wizard-empty', 'modal');
  await page.locator('.modal').getByText('เพิ่มรายการ').click(); await page.waitForTimeout(800);
  const cell = page.locator('.modal .o_data_row .o_field_widget[name=lot_id] input'); await cell.click(); await cell.fill('[คู่มือ] GC-001'); await page.waitForTimeout(1500);
  await page.locator('.o-autocomplete--dropdown-item', { hasText: 'GC-001' }).first().click(); await page.waitForTimeout(800);
  await shot('slab-wizard-picked', 'modal');
  await page.locator('.modal').getByRole('button', { name: 'ยืนยันการเลือก' }).click(); await page.waitForTimeout(1500);
  await shot('slab-line-selected');
  await page.getByRole('button', { name: 'ยืนยัน', exact: true }).first().click(); await page.waitForTimeout(2500);
  if (await page.locator('.modal').count()) { await shot('slab-confirm-dialog', 'modal'); await page.locator('.modal').getByRole('button', { name: /Confirm ต่อ/ }).click(); await page.waitForTimeout(2500); }
  await shot('slab-confirmed');
  await browser.close();
})().catch(e => { console.error('ERR', e.message); process.exit(1); });
