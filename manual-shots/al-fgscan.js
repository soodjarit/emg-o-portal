const { open } = require('/root/.claude/skills/playwright-odoo/scripts/odoo_pw.js');
const path = require('path');
const OUT = path.join(__dirname, 'inv', 'img');
const BASE = 'https://eg-tst.mx-erp.com';
(async () => {
  const { browser, page } = await open({ baseUrl: BASE, db: 'eg-tst', company: 'Empire Granite' });
  page.setDefaultTimeout(15000);
  await page.setViewportSize({ width: 1700, height: 1000 });
  const clean = () => page.evaluate(() => document.querySelectorAll('.o_notification').forEach(e => e.remove()));
  await page.goto(`${BASE}/odoo/action-stock.action_picking_tree_all/3035`); await page.waitForSelector('.o_form_view'); await page.waitForTimeout(3000); await clean();
  await page.locator('.o_statusbar_buttons button.btn-primary').first().click();
  await page.waitForTimeout(3500);
  console.log('MODAL', await page.locator('.modal').count() ? (await page.locator('.modal').innerText()).replace(/\n/g,' | ').slice(0,400) : '-');
  await page.screenshot({ path: `${OUT}/del-fg-scan-error.png`, clip: { x: 300, y: 150, width: 1100, height: 520 } });
  await browser.close();
})().catch(e => { console.error('ERR', e.message.slice(0, 300)); process.exit(1); });
