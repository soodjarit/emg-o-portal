const { open } = require('/root/.claude/skills/playwright-odoo/scripts/odoo_pw.js');
const path = require('path');
const OUT = path.join(__dirname, 'inv', 'img');
const BASE = 'https://eg-tst.mx-erp.com';
(async () => {
  const { browser, page } = await open({ baseUrl: BASE, db: 'eg-tst', company: 'Empire Granite' });
  await page.setViewportSize({ width: 1700, height: 1000 });
  const clean = () => page.evaluate(() => document.querySelectorAll('.o_notification').forEach(e => e.remove()));
  await page.goto(`${BASE}/odoo/action-stock.action_picking_tree_all/new`);
  await page.waitForSelector('.o_form_view'); await page.waitForTimeout(3000); await clean();
  const inputs = await page.locator('.o_form_view input, .o_form_view .o_field_widget').evaluateAll(els => els.map(e => (e.id || e.getAttribute('name') || e.className).toString().slice(0, 60)));
  console.log('FIELDS', JSON.stringify(inputs));
  await page.screenshot({ path: `${OUT}/mv-0-new.png` });
  await browser.close();
})().catch(e => { console.error('ERR', e.message); process.exit(1); });
