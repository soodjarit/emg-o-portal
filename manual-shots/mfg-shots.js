// MFG-1 screenshots: FG production order. 2419 = draft (not yet moved/confirmed), 2418 = done.
const { open } = require('/root/.claude/skills/playwright-odoo/scripts/odoo_pw.js');
const path = require('path');
const OUT = path.join(__dirname, 'mfg', 'img');
const BASE = 'https://eg-tst.mx-erp.com';
(async () => {
  const { browser, page } = await open({ baseUrl: BASE, db: 'eg-tst', company: 'Empire Granite' });
  await page.setViewportSize({ width: 1700, height: 1000 });
  const shot = async (n, h = 1000) => { await page.waitForTimeout(1500); await page.evaluate(() => document.querySelectorAll('.o_notification').forEach(e => e.remove())); await page.screenshot({ path: `${OUT}/${n}.png`, clip: { x: 0, y: 0, width: 1110, height: h } }); console.log('shot', n); };
  const go = async (id) => { await page.goto(`${BASE}/odoo/action-mrp.mrp_production_action/${id}`); await page.waitForSelector('.o_form_view'); };
  await go(2419);
  await shot('fgmo-draft');
  await page.getByRole('tab', { name: 'Slab ที่จะตัด' }).click(); await page.setViewportSize({ width: 1700, height: 1350 }); await shot('fgmo-sources', 1350); await page.setViewportSize({ width: 1700, height: 1000 });
  await go(2418);
  await page.getByRole('tab', { name: 'ผลผลิต FG' }).click(); await shot('fgmo-done-output');
  await browser.close();
})().catch(e => { console.error('ERR', e.message); process.exit(1); });
