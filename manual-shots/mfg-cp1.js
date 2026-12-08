const { open } = require('/root/.claude/skills/playwright-odoo/scripts/odoo_pw.js');
const path = require('path');
const OUT = path.join(__dirname, 'mfg', 'img');
const BASE = 'https://eg-tst.mx-erp.com';
(async () => {
  const { browser, page } = await open({ baseUrl: BASE, db: 'eg-tst', company: 'Empire Granite' });
  await page.setViewportSize({ width: 1700, height: 1350 });
  const clean = () => page.evaluate(() => document.querySelectorAll('.o_notification').forEach(e => e.remove()));
  await page.goto(`${BASE}/odoo/manufacturing/81/mrp.production/2425`);
  await page.waitForSelector('.o_form_view'); await page.waitForTimeout(3000); await clean();
  await page.screenshot({ path: `${OUT}/cp-1-draft.png` });
  console.log('BTN', JSON.stringify(await page.locator('.o_statusbar_buttons button').allInnerTexts()));
  console.log('TABS', JSON.stringify(await page.locator('.o_notebook .nav-link').allInnerTexts()));
  const cb = page.getByText('ไม่มีการประกอบต่อ').first();
  console.log('FLAG', await cb.count());
  await cb.click(); await page.waitForTimeout(800);
  await page.screenshot({ path: `${OUT}/cp-2-flag.png` });
  await browser.close();
})().catch(e => { console.error('ERR', e.message); process.exit(1); });
