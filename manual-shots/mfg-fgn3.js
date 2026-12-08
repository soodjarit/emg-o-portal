const { open } = require('/root/.claude/skills/playwright-odoo/scripts/odoo_pw.js');
const path = require('path');
const OUT = path.join(__dirname, 'mfg', 'img');
const BASE = 'https://eg-tst.mx-erp.com';
(async () => {
  const { browser, page } = await open({ baseUrl: BASE, db: 'eg-tst', company: 'Empire Granite' });
  await page.setViewportSize({ width: 1700, height: 1350 });
  const clean = () => page.evaluate(() => document.querySelectorAll('.o_notification').forEach(e => e.remove()));
  await page.goto(`${BASE}/odoo/manufacturing/2428`); await page.waitForSelector('.o_form_view'); await page.waitForTimeout(3500); await clean();
  const f = page.locator('[name="sale_order_line_id"] input').first();
  await f.click(); await f.fill('S02482'); await page.waitForTimeout(1500);
  console.log('OPTS', JSON.stringify(await page.locator('.o-autocomplete--dropdown-menu li, .ui-autocomplete li').allInnerTexts()));
  await page.locator('.o-autocomplete--dropdown-menu li, .ui-autocomplete li').filter({ hasNotText: 'สร้าง' }).first().click(); await page.waitForTimeout(1000);
  await page.screenshot({ path: `${OUT}/nofg-6-so-linked.png` });
  await page.getByRole('button', { name: /ย้ายไปสถานีตัด/ }).click(); await page.waitForTimeout(4000);
  let n = 0;
  while (await page.locator('.modal').count() && n++ < 3) { console.log('DLG1', (await page.locator('.modal-body').last().innerText()).slice(0, 300)); await page.locator('.modal footer button').first().click(); await page.waitForTimeout(3000); }
  await page.getByRole('button', { name: 'ยืนยัน', exact: true }).click(); await page.waitForTimeout(5000);
  n = 0;
  while (await page.locator('.modal').count() && n++ < 3) { console.log('DLG2', (await page.locator('.modal-body').last().innerText()).slice(0, 300)); await page.locator('.modal footer button').first().click(); await page.waitForTimeout(3000); }
  await clean();
  await page.screenshot({ path: `${OUT}/nofg-7-confirmed.png` });
  console.log('BTN', JSON.stringify(await page.locator('.o_statusbar_buttons button:visible').allInnerTexts()));
  await browser.close();
})().catch(e => { console.error('ERR', e.message); process.exit(1); });
