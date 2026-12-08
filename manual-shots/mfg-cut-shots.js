// MFG-2 screenshots: Block -> Slab cut order MO 2420 (single use: completes it)
const { open } = require('/root/.claude/skills/playwright-odoo/scripts/odoo_pw.js');
const path = require('path');
const OUT = path.join(__dirname, 'mfg', 'img');
const BASE = 'https://eg-tst.mx-erp.com', MO = 2420;
(async () => {
  const { browser, page } = await open({ baseUrl: BASE, db: 'eg-tst', company: 'Empire Granite' });
  await page.setViewportSize({ width: 1700, height: 1000 });
  const shot = async (n, h = 1000, sel) => { await page.waitForTimeout(1500); await page.evaluate(() => document.querySelectorAll('.o_notification').forEach(e => e.remove())); await page.screenshot({ path: `${OUT}/${n}.png`, clip: { x: 0, y: 0, width: 1110, height: h } }); console.log('shot', n); };
  await page.goto(`${BASE}/odoo/action-mrp.mrp_production_action/${MO}`); await page.waitForSelector('.o_form_view');
  await shot('cutmo-progress');
  await page.getByRole('tab', { name: /Slab ที่ตัดได้/ }).click(); await shot('cutmo-slab-lines');
  await page.getByRole('button', { name: 'ตัดเสร็จ' }).click(); await page.waitForSelector('.modal'); await page.waitForTimeout(1000);
  await page.locator('.modal').screenshot({ path: `${OUT}/cutmo-review.png` }); console.log('shot cutmo-review');
  await page.locator('.modal').getByRole('button', { name: 'ยืนยันปิดงาน' }).click(); await page.waitForTimeout(4000);
  await shot('cutmo-done');
  await browser.close();
})().catch(e => { console.error('ERR', e.message); process.exit(1); });
