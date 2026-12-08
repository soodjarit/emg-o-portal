const { open } = require('/root/.claude/skills/playwright-odoo/scripts/odoo_pw.js');
const path = require('path');
const OUT = path.join(__dirname, 'acc', 'img');
const BASE = 'https://eg-tst.mx-erp.com';
(async () => {
  const { browser, page } = await open({ baseUrl: BASE, db: 'eg-tst', company: 'Empire Granite' });
  await page.setViewportSize({ width: 1700, height: 1000 });
  const clean = () => page.evaluate(() => document.querySelectorAll('.o_notification').forEach(e => e.remove()));
  await page.goto(`${BASE}/odoo/invoicing/2647/6/account.move/2648`); await page.waitForSelector('.o_form_view'); await page.waitForTimeout(3500); await clean();
  await page.locator('.o_field_cell[name="quantity"]').first().click(); await page.waitForTimeout(500);
  await page.locator('.o_data_row.o_selected_row [name="quantity"] input').first().fill('3'); await page.keyboard.press('Tab'); await page.waitForTimeout(1000);
  await page.screenshot({ path: `${OUT}/cn-4-qty3.png`, clip: { x: 0, y: 0, width: 1500, height: 850 } });
  await page.locator('button[name="action_post"]:visible').first().click(); await page.waitForTimeout(4000);
  while (await page.locator('.modal').count()) { console.log('EXTRA', (await page.locator('.modal-body').last().innerText()).slice(0, 200)); await page.locator('.modal footer button.btn-primary').first().click(); await page.waitForTimeout(3500); }
  await clean();
  await page.screenshot({ path: `${OUT}/cn-5-posted.png`, clip: { x: 0, y: 0, width: 1500, height: 850 } });
  await browser.close();
})().catch(e => { console.error('ERR', e.message); process.exit(1); });
