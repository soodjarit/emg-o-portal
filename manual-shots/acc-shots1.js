const { open } = require('/root/.claude/skills/playwright-odoo/scripts/odoo_pw.js');
const path = require('path');
const fs = require('fs');
const OUT = path.join(__dirname, 'acc', 'img');
fs.mkdirSync(OUT, { recursive: true });
const BASE = 'https://eg-tst.mx-erp.com';
async function shot(page, url, name, clip, tab) {
  await page.goto(`${BASE}${url}`); await page.waitForSelector('.o_form_view'); await page.waitForTimeout(2500);
  await page.evaluate(() => document.querySelectorAll('.o_notification').forEach(e => e.remove()));
  if (tab) { await page.locator(`.o_notebook .nav-link:has-text("${tab}")`).first().click(); await page.waitForTimeout(1200); }
  await page.screenshot({ path: `${OUT}/${name}.png`, clip });
}
(async () => {
  const { browser, page } = await open({ baseUrl: BASE, db: 'eg-tst', company: 'Empire Granite' });
  await page.setViewportSize({ width: 1700, height: 1100 });
  const clip = { x: 0, y: 0, width: 1500, height: 900 };
  await shot(page, '/odoo/action-account.action_move_out_invoice_type/2638', 'inv-customer', clip);
  await shot(page, '/odoo/action-account.action_move_out_invoice_type/2638', 'inv-customer-je', clip, 'รายการบันทึก');
  await shot(page, '/odoo/action-account.action_move_in_invoice_type/2639', 'bill-block', clip);
  await shot(page, '/odoo/action-account.action_move_in_invoice_type/2639', 'bill-block-je', clip, 'รายการบันทึก');
  await browser.close();
})().catch(e => { console.error('ERR', e.message); process.exit(1); });
