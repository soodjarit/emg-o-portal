const { open } = require('/root/.claude/skills/playwright-odoo/scripts/odoo_pw.js');
const path = require('path');
const OUT = path.join(__dirname, 'mfg', 'img');
const BASE = 'https://eg-tst.mx-erp.com';
(async () => {
  const { browser, page } = await open({ baseUrl: BASE, db: 'eg-tst', company: 'Empire Granite' });
  await page.setViewportSize({ width: 1700, height: 1000 });
  const clean = () => page.evaluate(() => document.querySelectorAll('.o_notification').forEach(e => e.remove()));
  await page.goto(`${BASE}/odoo/action-mrp.mrp_production_action/2440`); await page.waitForSelector('.o_form_view'); await page.waitForTimeout(3500); await clean();
  console.log('BTN0', (await page.locator('.o_form_statusbar button:visible').allInnerTexts()).join(' | '));
  await page.locator('.o_notebook .nav-link', { hasText: 'Slab ที่จะตัด' }).click(); await page.waitForTimeout(800);
  await page.locator('button:visible', { hasText: 'เลือก Slab อัตโนมัติ' }).first().click(); await page.waitForTimeout(3500);
  while (await page.locator('.modal').count()) { console.log('MODALA', (await page.locator('.modal-body').last().innerText()).slice(0, 300)); await page.locator('.modal footer button.btn-primary').first().click(); await page.waitForTimeout(3000); }
  await clean(); await page.mouse.wheel(0, 700); await page.waitForTimeout(600);
  await page.screenshot({ path: `${OUT}/fin-0-cp-draft.png` }); await page.mouse.wheel(0, -2000);
  await page.locator('.o_form_statusbar button:visible', { hasText: 'ย้ายไปสถานีตัด' }).first().click(); await page.waitForTimeout(4000);
  while (await page.locator('.modal').count()) { console.log('MODAL0', (await page.locator('.modal-body').last().innerText()).slice(0, 200)); await page.locator('.modal footer button.btn-primary').first().click(); await page.waitForTimeout(3500); }
  await clean(); await page.screenshot({ path: `${OUT}/fin-0b-moved.png`, clip: { x: 0, y: 0, width: 1500, height: 1000 } });
  await page.locator('button[name="action_confirm"]:visible').first().click(); await page.waitForTimeout(4000);
  while (await page.locator('.modal').count()) { console.log('MODAL', (await page.locator('.modal-body').last().innerText()).slice(0, 200)); await page.locator('.modal footer button.btn-primary').first().click(); await page.waitForTimeout(3500); }
  await clean();
  console.log('BTN1', (await page.locator('.o_form_statusbar button:visible').allInnerTexts()).join(' | '));
  console.log('TABS', (await page.locator('.o_notebook .nav-link:visible').allInnerTexts()).join(' | '));
  await page.screenshot({ path: `${OUT}/fin-1-cp-confirmed.png`, clip: { x: 0, y: 0, width: 1500, height: 1000 } });
  await browser.close();
})().catch(e => { console.error('ERR', e.message); process.exit(1); });
