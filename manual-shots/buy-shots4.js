const { open } = require('/root/.claude/skills/playwright-odoo/scripts/odoo_pw.js');
const path = require('path');
const OUT = path.join(__dirname, 'buy', 'img');
const BASE = 'https://eg-tst.mx-erp.com';
(async () => {
  const { browser, page } = await open({ baseUrl: BASE, db: 'eg-tst', company: 'Empire Granite' });
  await page.setViewportSize({ width: 1700, height: 1000 });
  await page.goto(`${BASE}/odoo/stone.bundle/1959`); await page.waitForSelector('.o_form_view'); await page.waitForTimeout(2500);
  await page.evaluate(() => document.querySelectorAll('.o_notification').forEach(e => e.remove()));
  await page.screenshot({ path: `${OUT}/block-form.png`, clip: { x: 0, y: 0, width: 1110, height: 1000 } }); console.log('shot');
  await page.goto(`${BASE}/odoo/action-purchase.purchase_form_action/799`); await page.waitForSelector('.o_form_view'); await page.waitForTimeout(2000);
  await page.screenshot({ path: `${OUT}/po-after.png`, clip: { x: 0, y: 0, width: 1110, height: 760 } }); console.log('shot2');
  await browser.close();
})().catch(e => { console.error('ERR', e.message); process.exit(1); });
