const { open } = require('/root/.claude/skills/playwright-odoo/scripts/odoo_pw.js');
const path = require('path');
const OUT = path.join(__dirname, 'bug', 'img');
const BASE = 'https://eg-tst.mx-erp.com';
(async () => {
  const { browser, page } = await open({ baseUrl: BASE, db: 'eg-tst', company: 'Empire Granite' });
  page.setDefaultTimeout(15000);
  await page.setViewportSize({ width: 1500, height: 700 });
  await page.goto(`${BASE}/odoo/action-stock_landed_costs.action_stock_landed_cost/76`); await page.waitForTimeout(6000);
  await page.getByRole('tab', { name: 'ปรับการประเมินมูลค่า' }).click(); await page.waitForTimeout(1500);
  await page.screenshot({ path: `${OUT}/bug3-4-valuation-tab.png` });
  console.log((await page.locator('.o_form_view').innerText()).replace(/\n/g, ' | ').slice(300, 900));
  await browser.close();
})().catch(e => { console.error('ERR', e.message.slice(0, 300)); process.exit(1); });
