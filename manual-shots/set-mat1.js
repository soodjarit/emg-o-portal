const { open } = require('/root/.claude/skills/playwright-odoo/scripts/odoo_pw.js');
const path = require('path');
const OUT = path.join(__dirname, 'setup', 'img');
const BASE = 'https://eg-tst.mx-erp.com';
(async () => {
  const { browser, page } = await open({ baseUrl: BASE, db: 'eg-tst', company: 'Empire Granite' });
  await page.setViewportSize({ width: 1700, height: 1500 });
  const clean = () => page.evaluate(() => document.querySelectorAll('.o_notification').forEach(e => e.remove()));
  await page.goto(`${BASE}/odoo/action-stone_slab_inventory.action_stone_material_setup_wizard`); await page.waitForSelector('.o_form_view', { timeout: 20000 }); await page.waitForTimeout(3000); await clean();
  await page.screenshot({ path: `${OUT}/mat-1-wizard.png` });
  console.log('FIELDS', JSON.stringify(await page.locator('.o_form_view [name]').evaluateAll(es => [...new Set(es.map(e => e.getAttribute('name')))])));
  console.log('BTN', JSON.stringify(await page.locator('.o_form_view button:visible').allInnerTexts()));
  await browser.close();
})().catch(e => { console.error('ERR', e.message); process.exit(1); });
