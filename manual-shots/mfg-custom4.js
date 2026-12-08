const { open } = require('/root/.claude/skills/playwright-odoo/scripts/odoo_pw.js');
const path = require('path');
const OUT = path.join(__dirname, 'mfg', 'img');
const BASE = 'https://eg-tst.mx-erp.com';
(async () => {
  const { browser, page } = await open({ baseUrl: BASE, db: 'eg-tst', company: 'Empire Granite' });
  await page.setViewportSize({ width: 1700, height: 1000 });
  await page.goto(`${BASE}/odoo/action-mrp.mrp_production_action/2421`); await page.waitForSelector('.o_form_view'); await page.waitForTimeout(3000);
  await page.evaluate(() => document.querySelectorAll('.o_notification').forEach(e => e.remove()));
  await page.locator('button:has-text("Generate Lot")').first().click(); await page.waitForTimeout(2000);
  await page.screenshot({ path: `${OUT}/custom-mo-lot.png`, clip: { x: 0, y: 0, width: 1500, height: 900 } });
  await page.locator('button:has-text("ผลิตทั้งหมด")').first().click(); await page.waitForTimeout(4000);
  await page.screenshot({ path: `${OUT}/custom-mo-after-produce.png` });
  await browser.close();
})().catch(e => { console.error('ERR', e.message); process.exit(1); });
