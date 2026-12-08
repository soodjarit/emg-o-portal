const { open } = require('/root/.claude/skills/playwright-odoo/scripts/odoo_pw.js');
const path = require('path');
const OUT = path.join(__dirname, 'mfg', 'img');
const BASE = 'https://eg-tst.mx-erp.com';
(async () => {
  const { browser, page } = await open({ baseUrl: BASE, db: 'eg-tst', company: 'Empire Granite' });
  await page.setViewportSize({ width: 1700, height: 1350 });
  const clean = () => page.evaluate(() => document.querySelectorAll('.o_notification').forEach(e => e.remove()));
  await page.goto(`${BASE}/odoo/action-mrp.mrp_production_action`);
  await page.waitForSelector('.o_list_view', { timeout: 20000 }); await page.waitForTimeout(2500);
  await page.getByRole('button', { name: 'สร้างงานผลิต' }).click();
  await page.waitForSelector('.modal'); await page.waitForTimeout(1500);
  await page.screenshot({ path: `${OUT}/nofg-1-wizard.png` });
  const inp = page.locator('.modal input').last();
  console.log('MODALINPUTS', JSON.stringify(await page.locator('.modal input').evaluateAll(es => es.map(e => e.id + '|' + e.type))));
  await page.locator('.modal [name="fg_product_id"] input').click();
  await page.locator('.modal [name="fg_product_id"] input').fill('1-2-232-FG'); await page.waitForTimeout(1500);
  await page.locator('.o-autocomplete--dropdown-menu li, .ui-autocomplete li').filter({ hasNotText: 'สร้าง' }).first().click(); await page.waitForTimeout(800);
  await page.screenshot({ path: `${OUT}/nofg-2-wizard-picked.png` });
  await page.getByRole('button', { name: 'เริ่มงาน' }).click();
  await page.waitForSelector('.o_form_view'); await page.waitForTimeout(3000); await clean();
  await page.screenshot({ path: `${OUT}/nofg-3-mo-new.png` });
  await page.getByText('เพิ่มรายการ').last().click(); await page.waitForTimeout(800);
  const cells = page.locator('.o_data_row.o_selected_row input');
  console.log('PIECEINPUTS', JSON.stringify(await cells.evaluateAll(es => es.map(e => (e.closest('td')?.getAttribute('name')||'') + '=' + e.value))));
  for (const [n, v] of [['width', 0.6], ['length', 0.6], ['thickness', 0.02], ['qty', 1]]) {
    const el = page.locator(`.o_data_row.o_selected_row td[name$="${n}"] input, .o_data_row.o_selected_row td[name="${n}"] input`).first();
    if (await el.count()) { await el.fill(String(v)); }
  }
  await page.locator('.o_form_view').click({ position: { x: 900, y: 200 } }); await page.waitForTimeout(800);
  await page.getByRole('tab', { name: 'Slab ที่จะตัด' }).click(); await page.waitForTimeout(800);
  const auto = page.getByRole('button', { name: /เลือก Slab อัตโนมัติ/ }); console.log('AUTOBTN', await auto.count());
  if (await auto.count()) { await auto.click(); await page.waitForTimeout(3000); }
  await clean();
  await page.screenshot({ path: `${OUT}/nofg-4-slabs.png` });
  console.log('MODALS', await page.locator('.modal').count(), (await page.locator('.modal').allInnerTexts()).join(' ## ').slice(0,600)); await page.screenshot({ path: `${OUT}/nofg-4b.png` });
  await page.getByRole('button', { name: 'ยืนยัน', exact: true }).click(); await page.waitForTimeout(4000);
  console.log('DLG', await page.locator('.modal-body').allInnerTexts());
  await page.screenshot({ path: `${OUT}/nofg-5-confirm-error.png` });
  console.log('URL2', page.url());
  await browser.close();
})().catch(e => { console.error('ERR', e.message); process.exit(1); });
