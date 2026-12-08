const { open } = require('/root/.claude/skills/playwright-odoo/scripts/odoo_pw.js');
const path = require('path');
const OUT = path.join(__dirname, 'bug', 'img');
const BASE = 'https://eg-tst.mx-erp.com';
(async () => {
  const { browser, page } = await open({ baseUrl: BASE, db: 'eg-tst', company: 'Empire Granite' });
  page.setDefaultTimeout(15000);
  await page.setViewportSize({ width: 1500, height: 950 });
  const clean = () => page.evaluate(() => document.querySelectorAll('.o_notification').forEach(e => e.remove()));
  // BUG-014 confirm
  await page.goto(`${BASE}/odoo/action-stock.action_picking_tree_all/3064`); await page.waitForTimeout(6000); await clean();
  console.log('BTNS', await page.locator('.o_statusbar_buttons button, .o_form_statusbar button').allInnerTexts()); await page.getByRole('button', { name: 'ยืนยัน', exact: true }).click({ timeout: 8000 });
  await page.waitForTimeout(5000); await clean();
  await page.screenshot({ path: `${OUT}/bug14-2-after-confirm.png` });
  console.log('AFTER', (await page.locator('.o_form_view').innerText()).replace(/\n/g, ' | ').slice(0, 600));
  await browser.close();
})().catch(e => { console.error('ERR', e.message.slice(0, 300)); process.exit(1); });
