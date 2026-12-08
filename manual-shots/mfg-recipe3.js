const { open } = require('/root/.claude/skills/playwright-odoo/scripts/odoo_pw.js');
const path = require('path');
const OUT = path.join(__dirname, 'mfg', 'img');
const BASE = 'https://eg-tst.mx-erp.com';
(async () => {
  const { browser, page } = await open({ baseUrl: BASE, db: 'eg-tst', company: 'Empire Granite' });
  await page.setViewportSize({ width: 1700, height: 1000 });
  for (const [id, name] of [[2422, 'recipe-mo-assembly'], [2423, 'recipe-mo-cutplan']]) {
    await page.goto(`${BASE}/odoo/action-mrp.mrp_production_action/${id}`); await page.waitForSelector('.o_form_view'); await page.waitForTimeout(3500);
    await page.evaluate(() => document.querySelectorAll('.o_notification').forEach(e => e.remove()));
    await page.screenshot({ path: `${OUT}/${name}.png`, clip: { x: 0, y: 0, width: 1500, height: 950 } });
  }
  await browser.close();
})().catch(e => { console.error('ERR', e.message); process.exit(1); });
