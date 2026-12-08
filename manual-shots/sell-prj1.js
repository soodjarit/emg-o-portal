const { open } = require('/root/.claude/skills/playwright-odoo/scripts/odoo_pw.js');
const path = require('path');
const OUT = path.join(__dirname, 'sell', 'img');
const BASE = 'https://eg-tst.mx-erp.com';
(async () => {
  const { browser, page } = await open({ baseUrl: BASE, db: 'eg-tst', company: 'Empire Granite' });
  await page.setViewportSize({ width: 1700, height: 1000 });
  const clean = () => page.evaluate(() => document.querySelectorAll('.o_notification').forEach(e => e.remove()));
  await page.goto(`${BASE}/odoo/action-sale.action_quotations_with_onboarding/2498`); await page.waitForSelector('.o_form_view'); await page.waitForTimeout(4000); await clean();
  await page.screenshot({ path: `${OUT}/prj-so-draft.png`, clip: { x: 0, y: 0, width: 1500, height: 900 } });
  console.log('HEAD', (await page.locator('.o_list_renderer thead').first().innerText()).replace(/\n/g, ' | '));
  console.log('OPT', await page.locator('.o_optional_columns_dropdown_toggle').count());
  console.log('BTN', JSON.stringify(await page.locator('.o_form_statusbar button:visible').allInnerTexts()));
  await page.locator('button[name="action_confirm"]:visible').first().click(); await page.waitForTimeout(5000);
  let n = 0;
  while (await page.locator('.modal').count() && n++ < 3) { console.log('DLG', (await page.locator('.modal-body').last().innerText()).slice(0, 200)); await page.locator('.modal footer button.btn-primary').first().click(); await page.waitForTimeout(4000); }
  await clean();
  await page.screenshot({ path: `${OUT}/prj-so-confirmed.png`, clip: { x: 0, y: 0, width: 1500, height: 700 } });
  console.log('SMART', JSON.stringify(await page.locator('.oe_button_box button, .o_form_statusbar ~ * .oe_stat_button').allInnerTexts()));
  await browser.close();
})().catch(e => { console.error('ERR', e.message); process.exit(1); });
