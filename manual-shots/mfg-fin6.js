const { open } = require('/root/.claude/skills/playwright-odoo/scripts/odoo_pw.js');
const path = require('path');
const OUT = path.join(__dirname, 'mfg', 'img');
const BASE = 'https://eg-tst.mx-erp.com';
(async () => {
  const { browser, page } = await open({ baseUrl: BASE, db: 'eg-tst', company: 'Empire Granite' });
  await page.setViewportSize({ width: 1700, height: 1000 });
  const clean = () => page.evaluate(() => document.querySelectorAll('.o_notification').forEach(e => e.remove()));
  await page.goto(`${BASE}/odoo/action-mrp.mrp_production_action/2422`); await page.waitForSelector('.o_form_view'); await page.waitForTimeout(3500); await clean();
  await page.locator('.o_form_statusbar button:visible', { hasText: 'ผลิตทั้งหมด' }).first().click(); await page.waitForTimeout(5000);
  let n = 0;
  while (await page.locator('.modal').count() && n++ < 4) { console.log('MODAL', (await page.locator('.modal-body').last().innerText()).slice(0, 400), '|', (await page.locator('.modal footer button').allInnerTexts()).join('/')); await page.locator('.modal-content').last().screenshot({ path: `${OUT}/asm-5-dialog${n}.png` }); await page.locator('.modal footer button.btn-primary').first().click(); await page.waitForTimeout(5000); }
  await clean();
  console.log('BTN', (await page.locator('.o_form_statusbar button:visible').allInnerTexts()).join(' | '));
  await page.screenshot({ path: `${OUT}/asm-6-done.png` });
  await browser.close();
})().catch(e => { console.error('ERR', e.message); process.exit(1); });
