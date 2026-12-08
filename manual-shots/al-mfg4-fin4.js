const { open } = require('/root/.claude/skills/playwright-odoo/scripts/odoo_pw.js');
const path = require('path');
const OUT = path.join(__dirname, 'mfg', 'img');
const BASE = 'https://eg-tst.mx-erp.com';
(async () => {
  const { browser, page } = await open({ baseUrl: BASE, db: 'eg-tst', company: 'Empire Granite' });
  await page.setViewportSize({ width: 1700, height: 1000 });
  const clean = () => page.evaluate(() => document.querySelectorAll('.o_notification').forEach(e => e.remove()));
  await page.goto(`${BASE}/odoo/action-mrp.mrp_production_action/2439`); await page.waitForSelector('.o_form_view'); await page.waitForTimeout(3500); await clean();
  console.log('BTN', (await page.locator('.o_form_statusbar button:visible').allInnerTexts()).join(' | '));
  console.log('TABS', (await page.locator('.o_notebook .nav-link:visible').allInnerTexts()).join(' | '));
  await page.screenshot({ path: `${OUT}/asm-1-top.png` });
  await page.mouse.wheel(0, 700); await page.waitForTimeout(600);
  await page.screenshot({ path: `${OUT}/asm-2-lower.png` });
  console.log('ALLBTN', (await page.locator('.o_form_view button:visible').allInnerTexts()).join(' | '));
  await browser.close();
})().catch(e => { console.error('ERR', e.message); process.exit(1); });
