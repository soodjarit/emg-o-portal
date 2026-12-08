const { open } = require('/root/.claude/skills/playwright-odoo/scripts/odoo_pw.js');
const path = require('path');
const OUT = path.join(__dirname, 'mfg', 'img');
const BASE = 'https://eg-tst.mx-erp.com';
(async () => {
  const { browser, page } = await open({ baseUrl: BASE, db: 'eg-tst', company: 'Empire Granite' });
  await page.setViewportSize({ width: 1700, height: 1000 });
  const clean = () => page.evaluate(() => document.querySelectorAll('.o_notification').forEach(e => e.remove()));
  await page.goto(`${BASE}/odoo/manufacturing/81/mrp.production/2425`);
  await page.waitForSelector('.o_form_view'); await page.waitForTimeout(3000); await clean();
  await page.getByRole('button', { name: 'ถอดแบบเสร็จ' }).click(); await page.waitForTimeout(6000); await clean();
  console.log('MODAL', await page.locator('.modal').count() ? await page.locator('.modal').innerText() : '-');
  console.log('BTN', JSON.stringify(await page.locator('.o_statusbar_buttons button').allInnerTexts()));
  console.log('STAT', JSON.stringify(await page.locator('.oe_button_box button').allInnerTexts()));
  await page.screenshot({ path: `${OUT}/cp-6-done.png` });
  await browser.close();
})().catch(e => { console.error('ERR', e.message); process.exit(1); });
