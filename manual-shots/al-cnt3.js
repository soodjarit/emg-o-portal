const { open } = require('/root/.claude/skills/playwright-odoo/scripts/odoo_pw.js');
const path = require('path');
const OUT = path.join(__dirname, 'inv', 'img');
const BASE = 'https://eg-tst.mx-erp.com';
(async () => {
  const { browser, page } = await open({ baseUrl: BASE, db: 'eg-tst', company: 'Empire Granite' });
  await page.setViewportSize({ width: 1700, height: 1000 });
  const clean = () => page.evaluate(() => document.querySelectorAll('.o_notification').forEach(e => e.remove()));
  await page.goto(`${BASE}/odoo/action-stock.action_view_inventory_tree`);
  await page.waitForSelector('.o_list_view', { timeout: 20000 }); await page.waitForTimeout(2500); await clean();
  const s = page.locator('.o_searchview_input'); await s.click();
  await s.fill('1756-008'); await page.waitForTimeout(800);
  const sug = await page.locator('.o_searchview_autocomplete .dropdown-item, .o_searchview_autocomplete li').allInnerTexts(); console.log('SUG', JSON.stringify(sug));
  await page.locator('.o_searchview_autocomplete .dropdown-item, .o_searchview_autocomplete li').filter({ hasText: 'ล็อต' }).first().click(); await page.waitForTimeout(2000);
  await page.screenshot({ path: `${OUT}/cnt-1-list.png` });
  const cell = page.locator('.o_data_row td[name=inventory_quantity]').first(); await cell.click(); await page.waitForTimeout(600);
  const inp = page.locator('.o_data_row td[name=inventory_quantity] input').first(); await inp.fill('0'); await page.waitForTimeout(300);
  await page.locator('.o_list_view').click({ position: { x: 800, y: 500 } }); await page.waitForTimeout(1500);
  await page.screenshot({ path: `${OUT}/cnt-2-counted.png` });
  console.log('ROW', (await page.locator('.o_data_row').first().innerText()).replace(/\n/g, ' | '));
  console.log('BTNS', JSON.stringify(await page.locator('.o_data_row button').allInnerTexts()));
  await page.locator('.o_data_row button').filter({ hasText: 'ใช้' }).first().click(); await page.waitForTimeout(2500);
  console.log('MODAL', await page.locator('.modal').count() ? (await page.locator('.modal').innerText()).slice(0, 500) : '-');
  await page.screenshot({ path: `${OUT}/cnt-3-apply.png` });
  await page.waitForTimeout(500);
  const cancel = page.locator('.modal button').filter({ hasText: 'ยกเลิก' }); console.log('CANCELBTN', await cancel.count());
  if (await cancel.count()) { await cancel.first().click(); await page.waitForTimeout(1500); }
  await browser.close();
})().catch(e => { console.error('ERR', e.message); process.exit(1); });
