// Re-capture every BOQ manual screenshot (read-only: wizards are cancelled, nothing saved).
// Usage: ODOO_CREDS_FILE=<creds.json> node boq-shots.js [name ...]   (no names = all)
// Needs the sample data on eg-tst: customer "[คู่มือ] บริษัท ตัวอย่างพัฒนา จำกัด", BOQ id SAMPLE (quoted, FG approved,
// Cut List imported) and DRAFT (id of a draft BOQ, e.g. the revision made from the Cut List).
// Each wiki page keeps `<!-- shot:NAME -->` under its image; the uploader replaces only that image with img/NAME.png.
const { open } = require('/root/.claude/skills/playwright-odoo/scripts/odoo_pw.js');
const fs = require('fs'), path = require('path'), cp = require('child_process');
const OUT = path.join(__dirname, 'boq', 'img');
fs.mkdirSync(OUT, { recursive: true });
const BASE = 'https://eg-tst.mx-erp.com', SAMPLE = 1735, DRAFT = 1738;
const XLSX = path.join(__dirname, 'boq', 'sample-files');
const want = new Set(process.argv.slice(2));
const on = (n) => !want.size || want.has(n);
(async () => {
  const { browser, page } = await open({ baseUrl: BASE, db: 'eg-tst', company: 'Empire Granite' });
  await page.setViewportSize({ width: 1700, height: 1000 });
  const shot = async (n, loc, clip) => {
    await page.waitForTimeout(1200);
    await page.evaluate(() => {
      document.querySelectorAll('.o_notification').forEach(e => e.remove());
      document.querySelectorAll('.o_list_view tbody tr.o_data_row').forEach(r => { if (!r.closest('.modal') && !r.innerText.includes('[คู่มือ]')) r.remove(); });
      document.querySelectorAll('.o_list_view tfoot').forEach(e => { if (!e.closest('.modal')) e.remove(); });
    });
    await (loc ? loc.screenshot({ path: `${OUT}/${n}.png` }) : page.screenshot({ path: `${OUT}/${n}.png`, ...(clip ? { clip } : {}) }));
    console.log('shot', n);
  };
  const form = (id) => `${BASE}/odoo/action-boq_estimation.action_boq_document/${id}`;
  const goForm = async (id) => { await page.goto(form(id)); await page.waitForSelector('.o_form_view'); };
  const tab = async (t) => page.locator('.o_notebook .nav-link', { hasText: t }).first().click();

  // real customers never appear in manual images: list rows of other customers (and the sum footer) are removed from the DOM
  const goList = async () => {
    await page.goto(`${BASE}/odoo/action-boq_estimation.action_boq_document`); await page.waitForSelector('.o_list_view');
  };
  if (on('boq-list')) { await goList(); await shot('boq-list'); }
  if (['import-filled', 'import-preview'].some(on)) {
    await goList();
    await page.getByRole('button', { name: 'Import Excel' }).first().click(); await page.waitForSelector('.modal .o_form_view');
    const inp = page.locator('.modal .o_field_widget[name=partner_id] input'); await inp.click(); await inp.fill('[คู่มือ]'); await page.waitForTimeout(1500);
    await page.locator('.o-autocomplete--dropdown-item', { hasText: 'ตัวอย่างพัฒนา' }).first().click();
    await page.setInputFiles('.modal input[type=file]', `${XLSX}/BOQ-sample.xlsx`); await page.waitForTimeout(1200);
    await shot('import-filled');
    await page.locator('.modal').getByRole('button', { name: 'อ่านไฟล์' }).click(); await page.waitForSelector('.modal .o_list_view');
    await shot('import-preview'); await page.getByRole('button', { name: 'ยกเลิก' }).click();
  }
  if (['form-top', 'form-lines', 'tab-advanced', 'tab-contacts', 'tab-payment', 'tab-remark', 'tab-cutlist', 'pdf-quotation'].some(on)) {
    await goForm(SAMPLE); await shot('form-top');
    await page.locator('.o_notebook').scrollIntoViewIfNeeded(); await shot('form-lines');
    for (const [n, t] of [['tab-advanced', '⚙ ตั้งค่าขั้นสูง'], ['tab-contacts', 'ผู้ติดต่อและผู้ลงนาม'], ['tab-payment', 'เงื่อนไขการจ่ายเงิน'], ['tab-remark', 'หมายเหตุ'], ['tab-cutlist', '② Cut List']]) {
      if (on(n)) { await tab(t); await shot(n); }
    }
    if (on('pdf-quotation')) {
      await tab('① รายการ BOQ');
      const [dl] = await Promise.all([page.waitForEvent('download', { timeout: 60000 }), page.getByRole('button', { name: 'พิมพ์ใบเสนอราคา', exact: true }).click()]);
      await dl.saveAs(`${OUT}/pdf-quotation.pdf`);
      cp.execFileSync('python3', ['-I', '-c', `import fitz;fitz.open("${OUT}/pdf-quotation.pdf")[0].get_pixmap(dpi=110).save("${OUT}/pdf-quotation.png")`]);
      console.log('shot pdf-quotation');
    }
  }
  if (on('fg-pending')) { await goForm(DRAFT); await shot('fg-pending'); }
  if (on('sale-order')) { await page.goto(`${BASE}/odoo/action-sale.action_quotations_with_onboarding/2453`); await page.waitForSelector('.o_form_view'); await shot('sale-order', null, { x: 0, y: 0, width: 1110, height: 1000 }); }  // chatter cropped (shows real user names)
  if (['cutlist-upload', 'cutlist-preview', 'cutlist-compare'].some(on)) {
    await goForm(SAMPLE); await tab('② Cut List');
    if (['cutlist-upload', 'cutlist-preview'].some(on)) {
      await page.getByRole('button', { name: 'นำเข้า Cut List' }).click(); await page.waitForSelector('.modal .o_form_view'); await shot('cutlist-upload');
      await page.setInputFiles('.modal input[type=file]', `${XLSX}/CutList-sample.xlsx`); await page.waitForTimeout(1200);
      await page.locator('.modal').getByRole('button', { name: 'อ่านไฟล์' }).click(); await page.waitForSelector('.modal .o_list_view'); await shot('cutlist-preview');
      await page.locator('.modal').getByRole('button', { name: 'ยกเลิก' }).click(); await page.waitForTimeout(800);
    }
    if (on('cutlist-compare')) { await page.getByRole('button', { name: 'เทียบ ตร.ม.' }).click(); await page.waitForSelector('.modal .o_form_view'); await shot('cutlist-compare'); }
  }
  await browser.close();
})().catch(e => { console.error('ERR', e.message); process.exit(1); });
