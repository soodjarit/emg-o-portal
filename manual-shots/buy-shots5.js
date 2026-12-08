const { open } = require('/root/.claude/skills/playwright-odoo/scripts/odoo_pw.js');
const path = require('path');
const OUT = path.join(__dirname, 'buy', 'img');
const BASE = 'https://eg-tst.mx-erp.com';
(async () => {
  const { browser, page } = await open({ baseUrl: BASE, db: 'eg-tst', company: 'Empire Granite' });
  await page.setViewportSize({ width: 1700, height: 1200 });
  await page.goto(`${BASE}/odoo/stone.container/97`); await page.waitForSelector('.o_form_view'); await page.waitForTimeout(2500);
  const shot = async (n, h) => { await page.evaluate(() => document.querySelectorAll('.o_notification').forEach(e => e.remove())); await page.screenshot({ path: `${OUT}/${n}.png`, clip: { x: 0, y: 0, width: 1110, height: h } }); console.log('shot', n); };
  await shot('container-blocks', 900);
  await page.getByRole('tab', { name: /ค่าใช้จ่าย/ }).click(); await page.waitForTimeout(1500);
  await shot('container-costs', 1200);
  await page.getByRole('button', { name: 'ลงต้นทุนค่าขนส่งเข้าสต็อก' }).click(); await page.waitForTimeout(2500);
  console.log('NOTIF', await page.locator('.o_notification').allInnerTexts());
  await browser.close();
})().catch(e => { console.error('ERR', e.message); process.exit(1); });
