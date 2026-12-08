const { open } = require('/root/.claude/skills/playwright-odoo/scripts/odoo_pw.js');
const path = require('path');
const OUT = path.join(__dirname, 'buy', 'img');
const BASE = 'https://eg-tst.mx-erp.com';
(async () => {
  const { browser, page } = await open({ baseUrl: BASE, db: 'eg-tst', company: 'Empire Granite' });
  await page.setViewportSize({ width: 1700, height: 1000 });
  const clean = () => page.evaluate(() => document.querySelectorAll('.o_notification').forEach(e => e.remove()));
  await page.goto(`${BASE}/odoo/action-stock.action_picking_tree_all/3060`); await page.waitForSelector('.o_form_view'); await page.waitForTimeout(3500); await clean();
  await page.getByText('รายละเอียด', { exact: true }).first().click(); await page.waitForTimeout(2500);
  console.log('MODAL', await page.locator('.modal').count());
  await page.screenshot({ path: `${OUT}/fg-detail-empty.png` });
  console.log('HEAD', (await page.locator('.modal .o_list_renderer thead').first().innerText()).replace(/\n/g, ' | '));
  console.log('ROW', (await page.locator('.modal .o_list_renderer tbody').first().innerText()).replace(/\n/g, ' | ').slice(0, 400));
  console.log('BTN', JSON.stringify(await page.locator('.modal button:visible, .modal a:visible').allInnerTexts()));
  await browser.close();
})().catch(e => { console.error('ERR', e.message); process.exit(1); });
