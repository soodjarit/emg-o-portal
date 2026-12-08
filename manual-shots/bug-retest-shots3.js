const { open } = require('/root/.claude/skills/playwright-odoo/scripts/odoo_pw.js');
const path = require('path');
const OUT = path.join(__dirname, 'bug', 'img');
const BASE = 'https://eg-tst.mx-erp.com';
(async () => {
  const { browser, page } = await open({ baseUrl: BASE, db: 'eg-tst', company: 'Empire Granite' });
  page.setDefaultTimeout(15000);
  await page.setViewportSize({ width: 1500, height: 950 });
  const clean = () => page.evaluate(() => document.querySelectorAll('.o_notification').forEach(e => e.remove()));
  await page.goto(`${BASE}/odoo/action-stock.action_picking_tree_all/3066`); await page.waitForTimeout(6000); await clean();
  console.log('BTN', await page.locator('button').allInnerTexts()); await page.screenshot({ path: OUT + '/dbg.png' }); await page.locator('button:has-text("ที่ต้องทำ")').first().click(); await page.waitForTimeout(5000); await clean();
  await page.screenshot({ path: `${OUT}/bug14-3-mark-todo.png` });
  console.log('TODO', (await page.locator('.o_form_view').innerText()).replace(/\n/g, ' | ').slice(0, 500));
  // open the operation details (optional column / row button)
  const detailBtn = page.locator('.o_data_row button[name="action_show_details"], .o_data_row .fa-list, .o_data_row [name="action_show_details"]').first();
  console.log('DETAILBTN', await detailBtn.count());
  if (await detailBtn.count()) { await detailBtn.click(); await page.waitForTimeout(3500); await clean(); await page.screenshot({ path: `${OUT}/bug14-4-details.png` }); console.log('DETAILS', (await page.locator('.modal').innerText().catch(() => '')).replace(/\n/g, ' | ').slice(0, 500)); }
  else {
    await page.locator('.o_optional_columns_dropdown_toggle').first().click().catch(() => {}); await page.waitForTimeout(1000);
    await page.screenshot({ path: `${OUT}/bug14-4-details.png` });
    console.log('OPTCOLS', (await page.locator('.o-dropdown--menu').innerText().catch(() => '')).replace(/\n/g, ' | ').slice(0, 300));
  }
  await browser.close();
})().catch(e => { console.error('ERR', e.message.slice(0, 300)); process.exit(1); });
