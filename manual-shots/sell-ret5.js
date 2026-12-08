const { open } = require('/root/.claude/skills/playwright-odoo/scripts/odoo_pw.js');
const path = require('path');
const OUT = path.join(__dirname, 'sell', 'img');
const BASE = 'https://eg-tst.mx-erp.com';
(async () => {
  const { browser, page } = await open({ baseUrl: BASE, db: 'eg-tst', company: 'Empire Granite' });
  await page.setViewportSize({ width: 1700, height: 1000 });
  const clean = () => page.evaluate(() => document.querySelectorAll('.o_notification').forEach(e => e.remove()));
  await page.goto(`${BASE}/odoo/action-stock.action_production_lot_form/47473`);
  await page.waitForSelector('.o_form_view'); await page.waitForTimeout(2500); await clean();
  await page.screenshot({ path: `${OUT}/ret-9-lot-returned.png` });
  await page.getByRole('button', { name: /ตรวจแล้ว/ }).click();
  await page.waitForTimeout(3500); await clean();
  await page.screenshot({ path: `${OUT}/ret-10-lot-ok.png` });
  console.log('URL', page.url());
  await browser.close();
})().catch(e => { console.error('ERR', e.message); process.exit(1); });
