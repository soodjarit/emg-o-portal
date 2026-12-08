const { open } = require('/root/.claude/skills/playwright-odoo/scripts/odoo_pw.js');
const path = require('path');
const OUT = path.join(__dirname, 'buy', 'img');
const BASE = 'https://eg-tst.mx-erp.com';
(async () => {
  const { browser, page } = await open({ baseUrl: BASE, db: 'eg-tst', company: 'Empire Granite' });
  await page.setViewportSize({ width: 1700, height: 1000 });
  const clean = () => page.evaluate(() => document.querySelectorAll('.o_notification').forEach(e => e.remove()));
  await page.goto(`${BASE}/odoo/action-stock.action_picking_tree_all/3060`); await page.waitForSelector('.o_form_view'); await page.waitForTimeout(3500); await clean();
  // 1) validate with no size -> expect error
  await page.locator('button[name="button_validate"]:visible').first().click(); await page.waitForTimeout(3500);
  const err = await page.locator('.modal-body').allInnerTexts(); console.log('ERR1', JSON.stringify(err).slice(0, 500));
  if (await page.locator('.modal').count()) { await page.locator('.modal-content').last().screenshot({ path: `${OUT}/fg-err-nosize.png` }); await page.locator('.modal footer button').first().click(); await page.waitForTimeout(1000); }
  // 2) fill detail
  await page.getByText('รายละเอียด', { exact: true }).first().click(); await page.waitForTimeout(2500);
  const row = page.locator('.modal .o_list_renderer tbody tr.o_data_row').first();
  const cells = row.locator('td.o_data_cell');
  console.log('NCELLS', await cells.count());
  await cells.nth(0).click(); await page.waitForTimeout(500);
  const lot = page.locator('.modal .o_list_renderer tbody tr.o_data_row input').first();
  await lot.fill('FG-GUIDE-001'); await page.waitForTimeout(700);
  console.log('AUTOC', JSON.stringify(await page.locator('.o-autocomplete--dropdown-menu li, .ui-autocomplete li').allInnerTexts()));
  await page.keyboard.press('Tab'); await page.waitForTimeout(500);
  await page.screenshot({ path: `${OUT}/fg-detail-lot.png` });
  console.log('INPUTS', JSON.stringify(await page.locator('.modal .o_list_renderer tbody tr.o_data_row input').evaluateAll(es => es.map(e => (e.getAttribute('name') || e.closest('td')?.getAttribute('name') || '') + '=' + e.value))));
  await browser.close();
})().catch(e => { console.error('ERR', e.message); process.exit(1); });
