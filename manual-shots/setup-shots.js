// Re-capture the line-6 (setup) manual screenshots used by the BOQ-related setup pages. Read-only: nothing is saved.
// Usage: ODOO_CREDS_FILE=<creds.json> node setup-shots.js [name ...]   (no names = all)
// Sample data on eg-tst: products 26753 (labour) / 26754 (consumable), signatories "[คู่มือ] ..." and "(ตัวอย่าง)".
// Real staff names never appear: signatory list rows are filtered to sample names only.
const { open } = require('/root/.claude/skills/playwright-odoo/scripts/odoo_pw.js');
const fs = require('fs'), path = require('path');
const OUT = path.join(__dirname, 'setup', 'img');
fs.mkdirSync(OUT, { recursive: true });
const BASE = 'https://eg-tst.mx-erp.com';
const want = new Set(process.argv.slice(2));
const on = (n) => !want.size || want.has(n);
(async () => {
  const { browser, page } = await open({ baseUrl: BASE, db: 'eg-tst', company: 'Empire Granite' });
  await page.setViewportSize({ width: 1700, height: 1000 });
  const shot = async (n, clip) => {
    await page.waitForTimeout(1200);
    await page.evaluate(() => {
      document.querySelectorAll('.o_notification, .o_list_view .o_pager, .o_control_panel .o_pager').forEach(e => e.remove());
      document.querySelectorAll('.o_list_view tbody tr.o_data_row').forEach(r => {
        if (/สมเกียรติ|จุฑาภรณ์|ภัทรดนัย|คามิน|ฐานิศวร์|กังสดาล|จิราพร|รัตนวลี|ณัชมาศย์|อุรชา|กันต์หทัย|ประสริฐพร|วันวิภา/.test(r.innerText)) r.remove();
      });
    });
    await page.screenshot({ path: `${OUT}/${n}.png`, ...(clip ? { clip } : {}) });
    console.log('shot', n);
  };
  const go = async (url, sel) => { await page.goto(`${BASE}${url}`); await page.waitForSelector(sel); };
  if (on('product-boq-kind')) {
    await go('/odoo/action-sale.product_template_action/26753', '.o_form_view');
    await shot('product-boq-kind', { x: 0, y: 0, width: 1110, height: 800 });
  }
  if (on('signatory-list')) { await go('/odoo/action-mx_signatory.action_mx_signatory', '.o_list_view'); await shot('signatory-list', { x: 0, y: 0, width: 1700, height: 260 }); }
  if (on('signatory-form')) {
    await go('/odoo/action-mx_signatory.action_mx_signatory', '.o_list_view');
    await page.locator('.o_data_row', { hasText: '[คู่มือ] ผู้อนุมัติ' }).first().click(); await page.waitForSelector('.o_form_view');
    await shot('signatory-form', { x: 0, y: 0, width: 1400, height: 310 });
  }
  if (on('payment-preset-list')) { await go('/odoo/action-boq_estimation.action_boq_payment_preset', '.o_list_view'); await shot('payment-preset-list', { x: 0, y: 0, width: 1700, height: 400 }); }
  if (on('remark-default-list')) { await go('/odoo/action-boq_estimation.action_boq_remark_default', '.o_list_view'); await shot('remark-default-list', { x: 0, y: 0, width: 1700, height: 450 }); }
  await browser.close();
})().catch(e => { console.error('ERR', e.message); process.exit(1); });
