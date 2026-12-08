const { open } = require('/root/.claude/skills/playwright-odoo/scripts/odoo_pw.js');
const path = require('path');
const OUT = path.join(__dirname, 'mfg', 'img');
const BASE = 'https://eg-tst.mx-erp.com';
(async () => {
  const { browser, page } = await open({ baseUrl: BASE, db: 'eg-tst', company: 'Empire Granite' });
  await page.setViewportSize({ width: 1700, height: 1350 });
  const clean = () => page.evaluate(() => document.querySelectorAll('.o_notification').forEach(e => e.remove()));
  await page.goto(`${BASE}/odoo/manufacturing/81/mrp.production/2424`);
  await page.waitForSelector('.o_form_view'); await page.waitForTimeout(3000); await clean();
  await page.getByRole('button', { name: 'ทำผิวเสร็จ' }).click();
  await page.waitForTimeout(5000); await clean();
  const modal = await page.locator('.modal').count();
  console.log('MODAL', modal, modal ? await page.locator('.modal').innerText() : '');
  await page.screenshot({ path: `${OUT}/rf-6-done.png` });
  await browser.close();
})().catch(e => { console.error('ERR', e.message); process.exit(1); });
