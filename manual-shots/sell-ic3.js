const { open } = require('/root/.claude/skills/playwright-odoo/scripts/odoo_pw.js');
const path = require('path');
const OUT = path.join(__dirname, 'sell', 'img');
const BASE = 'https://eg-tst.mx-erp.com';
(async () => {
  const { browser, page } = await open({ baseUrl: BASE, db: 'eg-tst', company: 'Empire Granite' });
  await page.setViewportSize({ width: 1700, height: 1000 });
  await page.locator('.o_switch_company_menu button').click(); await page.waitForTimeout(600);
  await page.locator('.o-dropdown--menu').getByText('Empire Stone').first().click(); await page.waitForTimeout(2500);
  const go = async (url, name) => {
    await page.goto(`${BASE}${url}?cids=2-3`); await page.waitForSelector('.o_form_view'); await page.waitForTimeout(3000);
    await page.evaluate(() => document.querySelectorAll('.o_notification').forEach(e => e.remove()));
    await page.screenshot({ path: `${OUT}/${name}.png`, clip: { x: 0, y: 0, width: 1500, height: 800 } });
  };
  await go('/odoo/action-sale.action_quotations_with_onboarding/2464', 'ic-so-final');
  await go('/odoo/action-sale.action_quotations_with_onboarding/2466', 'ic-internal-so');
  await go('/odoo/action-purchase.purchase_form_action/800', 'ic-internal-po');
  await go('/odoo/action-stock.action_picking_tree_all/3038', 'ic-es-delivery');
  await go('/odoo/action-stock.action_picking_tree_all/3039', 'ic-eg-receipt');
  await browser.close();
})().catch(e => { console.error('ERR', e.message); process.exit(1); });
