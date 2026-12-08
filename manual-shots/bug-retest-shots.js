const { open } = require('/root/.claude/skills/playwright-odoo/scripts/odoo_pw.js');
const path = require('path');
const OUT = path.join(__dirname, 'bug', 'img');
const BASE = 'https://eg-tst.mx-erp.com';
(async () => {
  const { browser, page } = await open({ baseUrl: BASE, db: 'eg-tst', company: 'Empire Granite' });
  await page.setViewportSize({ width: 1500, height: 950 });
  const clean = () => page.evaluate(() => document.querySelectorAll('.o_notification').forEach(e => e.remove()));
  const go = async (url, name, wait = 5000) => {
    await page.goto(`${BASE}${url}`); await page.waitForTimeout(wait); await clean();
    await page.screenshot({ path: `${OUT}/${name}.png` });
    console.log('SHOT', name, (await page.locator('.o_form_view, .o_list_view').first().innerText().catch(() => '')).replace(/\n/g, ' | ').slice(0, 260));
  };
  // BUG-016
  await go('/odoo/action-account.action_account_journal_form/10', 'bug16-1-journal');
  // BUG-003
  await go('/odoo/action-stock_landed_costs.action_stock_landed_cost/76', 'bug3-1-landed-cost');
  await go('/odoo/action-stock.action_production_lot_form/47526', 'bug3-2-lot-a');
  await go('/odoo/action-stock.action_production_lot_form/47527', 'bug3-3-lot-b');
  // BUG-006
  await go('/odoo/action-sale.action_orders/2503', 'bug6-1-quotation');
  // BUG-013
  await go('/odoo/action-mrp.mrp_production_action/2425', 'bug13-1-mo');
  await go('/odoo/action-stock.action_production_lot_form/47540', 'bug13-2-lot-1');
  await go('/odoo/action-stock.action_production_lot_form/47541', 'bug13-3-lot-2');
  // BUG-014: draft -> confirm -> Details
  await go('/odoo/action-stock.action_picking_tree_all/3064', 'bug14-1-draft');
  await page.getByRole('button', { name: /ยืนยัน|Mark as Todo|Confirm/ }).first().click(); await page.waitForTimeout(4000); await clean();
  await page.screenshot({ path: `${OUT}/bug14-2-after-confirm.png` });
  console.log('AFTER CONFIRM', (await page.locator('.o_form_view').innerText()).replace(/\n/g, ' | ').slice(0, 500));
  await browser.close();
})().catch(e => { console.error('ERR', e.message); process.exit(1); });
