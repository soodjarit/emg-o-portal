const { open } = require('/root/.claude/skills/playwright-odoo/scripts/odoo_pw.js');
const path = require('path');
const OUT = path.join(__dirname, 'bug', 'img');
const BASE = 'https://eg-tst.mx-erp.com';
(async () => {
  const { browser, page } = await open({ baseUrl: BASE, db: 'eg-tst', company: 'Empire Granite' });
  await page.setViewportSize({ width: 1500, height: 950 });
  const clean = () => page.evaluate(() => document.querySelectorAll('.o_notification').forEach(e => e.remove()));
  await page.goto(`${BASE}/odoo/action-stock.action_production_lot_form/47473`); await page.waitForTimeout(5000); await clean();
  const lotText = (await page.locator('.o_form_view').innerText()).replace(/\n/g, ' | ');
  console.log('LOT has S02445 label:', /ถูกเลือกในใบขาย/.test(lotText), '| mentions S02445:', /S02445/.test(lotText));
  await page.screenshot({ path: `${OUT}/bug12-1-lot.png` });
  await page.goto(`${BASE}/odoo/action-sale.action_orders/2462`); await page.waitForTimeout(5000); await clean();
  console.log('SO', (await page.locator('.o_form_view').innerText()).replace(/\n/g, ' | ').slice(0, 400));
  await page.screenshot({ path: `${OUT}/bug12-2-order.png` });
  await browser.close();
})().catch(e => { console.error('ERR', e.message); process.exit(1); });
