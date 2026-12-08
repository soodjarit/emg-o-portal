const { open } = require('/root/.claude/skills/playwright-odoo/scripts/odoo_pw.js');
const path = require('path');
const OUT = path.join(__dirname, 'buy', 'img');
const BASE = 'https://eg-tst.mx-erp.com';
(async () => {
  const { browser, page } = await open({ baseUrl: BASE, db: 'eg-tst', company: 'Empire Granite' });
  await page.setViewportSize({ width: 1700, height: 1000 });
  const clean = () => page.evaluate(() => document.querySelectorAll('.o_notification').forEach(e => e.remove()));
  await page.goto(`${BASE}/odoo/action-stock.action_picking_tree_all/3060`); await page.waitForSelector('.o_form_view'); await page.waitForTimeout(3500); await clean();
  await page.getByText('รายละเอียด', { exact: true }).first().click(); await page.waitForTimeout(2500);
  const row = page.locator('.modal .o_list_renderer tbody tr.o_data_row').first();
  await row.locator('td.o_data_cell').nth(0).click(); await page.waitForTimeout(500);
  await page.locator('.modal .o_list_renderer tbody tr.o_data_row input').first().fill('FG-GUIDE-001');
  const setv = async (name, v) => { const i = page.locator(`.modal .o_list_renderer tbody tr.o_data_row [name="${name}"] input, .modal .o_list_renderer tbody tr.o_data_row input[name="${name}"]`).first(); await i.click(); await i.fill(String(v)); await page.waitForTimeout(300); };
  await setv('stone_fg_width_cm', 120); await setv('stone_fg_length_cm', 60); await setv('stone_fg_pcs', 5);
  await page.keyboard.press('Tab'); await page.waitForTimeout(800);
  console.log('INPUTS', JSON.stringify(await page.locator('.modal .o_list_renderer tbody tr.o_data_row input').evaluateAll(es => es.map(e => (e.getAttribute('name') || e.closest('td')?.getAttribute('name') || '') + '=' + e.value))));
  console.log('ROW', (await page.locator('.modal .o_list_renderer tbody').first().innerText()).replace(/\n/g, ' | ').slice(0, 300));
  await page.screenshot({ path: `${OUT}/fg-detail-filled.png` });
  await page.locator('.modal button:has-text("บันทึก")').first().click(); await page.waitForTimeout(2500); await clean();
  await page.screenshot({ path: `${OUT}/fg-receipt-lines.png`, clip: { x: 0, y: 0, width: 1500, height: 800 } });
  await page.locator('button[name="button_validate"]:visible').first().click(); await page.waitForTimeout(4000);
  let n = 0;
  while (await page.locator('.modal').count() && n++ < 3) {
    console.log('DIALOG', n, (await page.locator('.modal-body').last().innerText()).slice(0, 300).replace(/\n/g, ' '));
    await page.locator('.modal-content').last().screenshot({ path: `${OUT}/fg-validate-dialog${n}.png` });
    await page.locator('.modal footer button.btn-primary').first().click(); await page.waitForTimeout(4000);
  }
  await clean();
  await page.screenshot({ path: `${OUT}/fg-receipt-done.png`, clip: { x: 0, y: 0, width: 1500, height: 800 } });
  await browser.close();
})().catch(e => { console.error('ERR', e.message); process.exit(1); });
