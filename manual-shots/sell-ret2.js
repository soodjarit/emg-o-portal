const { open } = require('/root/.claude/skills/playwright-odoo/scripts/odoo_pw.js');
const path = require('path');
const OUT = path.join(__dirname, 'sell', 'img');
const BASE = 'https://eg-tst.mx-erp.com';
(async () => {
  const { browser, page } = await open({ baseUrl: BASE, db: 'eg-tst', company: 'Empire Granite' });
  await page.setViewportSize({ width: 1700, height: 1000 });
  const clean = () => page.evaluate(() => document.querySelectorAll('.o_notification').forEach(e => e.remove()));
  await page.goto(`${BASE}/odoo/action-434/3034/stock.picking/3048`);
  await page.waitForSelector('.o_form_view'); await page.waitForTimeout(2000); await clean();
  await page.getByText('รายละเอียด', { exact: true }).first().click();
  await page.waitForSelector('.modal'); await page.waitForTimeout(1500);
  await page.screenshot({ path: `${OUT}/ret-4-details.png` });
  const btns = await page.locator('.modal button').allInnerTexts();
  console.log('BTNS', JSON.stringify(btns));
  await browser.close();
})().catch(e => { console.error('ERR', e.message); process.exit(1); });
