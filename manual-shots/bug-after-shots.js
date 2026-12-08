const { open } = require('/root/.claude/skills/playwright-odoo/scripts/odoo_pw.js');
const path = require('path');
const OUT = path.join(__dirname, 'bug', 'img');
const BASE = 'https://eg-tst.mx-erp.com';
(async () => {
  const { browser, page } = await open({ baseUrl: BASE, db: 'eg-tst', company: 'Empire Granite' });
  page.setDefaultTimeout(15000);
  await page.setViewportSize({ width: 1500, height: 950 });
  const clean = () => page.evaluate(() => document.querySelectorAll('.o_notification').forEach(e => e.remove()));
  const go = async (url, name) => { await page.goto(`${BASE}${url}`); await page.waitForTimeout(7000); await clean(); await page.screenshot({ path: `${OUT}/${name}.png` }); console.log('SHOT', name); };
  await go('/odoo/action-sale.action_orders/2505', 'bug6-2-after-fix');
  await go('/odoo/action-stock.action_production_lot_form/47526', 'bug3-5-lot-a-after');
  await go('/odoo/action-stock.action_production_lot_form/47527', 'bug3-6-lot-b-after');
  await go('/odoo/action-stock.action_production_lot_form/47540', 'bug13-4-lot-1-after');
  await go('/odoo/action-stock.action_production_lot_form/47541', 'bug13-5-lot-2-after');
  await browser.close();
})().catch(e => { console.error('ERR', e.message.slice(0, 300)); process.exit(1); });
