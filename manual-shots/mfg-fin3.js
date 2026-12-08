const { open } = require('/root/.claude/skills/playwright-odoo/scripts/odoo_pw.js');
const path = require('path');
const OUT = path.join(__dirname, 'mfg', 'img');
const BASE = 'https://eg-tst.mx-erp.com';
(async () => {
  const { browser, page } = await open({ baseUrl: BASE, db: 'eg-tst', company: 'Empire Granite' });
  await page.setViewportSize({ width: 1700, height: 1000 });
  const clean = () => page.evaluate(() => document.querySelectorAll('.o_notification').forEach(e => e.remove()));
  await page.goto(`${BASE}/odoo/action-mrp.mrp_production_action/2423`); await page.waitForSelector('.o_form_view'); await page.waitForTimeout(3500); await clean();
  await page.locator('.o_notebook .nav-link', { hasText: 'ชิ้นงาน (แผน/จริง)' }).click(); await page.waitForTimeout(1000);
  await page.mouse.wheel(0, 700); await page.waitForTimeout(600);
  console.log('PBTN', (await page.locator('.o_notebook button:visible').allInnerTexts()).join(' | '));
  await page.screenshot({ path: `${OUT}/fin-3-pieces.png` });
  const cp = page.locator('.o_notebook button:visible', { hasText: 'คัดลอก' }).first();
  if (await cp.count()) { await cp.click(); await page.waitForTimeout(2500); await clean(); await page.screenshot({ path: `${OUT}/fin-3b-pieces-filled.png` }); }
  await page.locator('.o_form_statusbar button:visible', { hasText: 'ถอดแบบเสร็จ' }).first().click(); await page.waitForTimeout(5000);
  while (await page.locator('.modal').count()) { console.log('MODAL', (await page.locator('.modal-body').last().innerText()).slice(0, 300), '|', (await page.locator('.modal footer button').allInnerTexts()).join('/')); await page.locator('.modal-content').last().screenshot({ path: `${OUT}/fin-4-dialog.png` }); await page.locator('.modal footer button.btn-primary').first().click(); await page.waitForTimeout(5000); }
  await clean(); await page.mouse.wheel(0, -3000); await page.waitForTimeout(500);
  await page.screenshot({ path: `${OUT}/fin-5-done.png` });
  await browser.close();
})().catch(e => { console.error('ERR', e.message); process.exit(1); });
