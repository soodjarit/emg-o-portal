const { open } = require('/root/.claude/skills/playwright-odoo/scripts/odoo_pw.js');
const path = require('path');
const OUT = path.join(__dirname, 'mfg', 'img');
const BASE = 'https://eg-tst.mx-erp.com';
(async () => {
  const { browser, page } = await open({ baseUrl: BASE, db: 'eg-tst', company: 'Empire Granite' });
  await page.setViewportSize({ width: 1700, height: 1000 });
  const clean = () => page.evaluate(() => document.querySelectorAll('.o_notification').forEach(e => e.remove()));
  await page.goto(`${BASE}/odoo/action-mrp.mrp_production_action/2423`); await page.waitForSelector('.o_form_view'); await page.waitForTimeout(3500); await clean();
  await page.locator('.o_notebook .nav-link', { hasText: 'Slab ที่จะตัด' }).click(); await page.waitForTimeout(1000);
  await page.mouse.wheel(0, 700); await page.waitForTimeout(800);
  await page.screenshot({ path: `${OUT}/fin-2-slab-tab.png` });
  console.log('ADD', (await page.locator('.o_notebook .o_field_x2many_list_row_add a:visible').allInnerTexts()).join(' | '));
  await browser.close();
})().catch(e => { console.error('ERR', e.message); process.exit(1); });
