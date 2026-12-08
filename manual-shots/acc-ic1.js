const { open } = require('/root/.claude/skills/playwright-odoo/scripts/odoo_pw.js');
const path = require('path');
const OUT = path.join(__dirname, 'acc', 'img');
const BASE = 'https://eg-tst.mx-erp.com';
(async () => {
  const { browser, page } = await open({ baseUrl: BASE, db: 'eg-tst', company: 'Empire Granite' });
  await page.setViewportSize({ width: 1700, height: 1000 });
  const clean = () => page.evaluate(() => document.querySelectorAll('.o_notification').forEach(e => e.remove()));
  await page.goto(`${BASE}/odoo/action-stone_slab_inventory.action_stone_intercompany_dashboard`); await page.waitForTimeout(7000); await clean();
  await page.screenshot({ path: `${OUT}/ic-dash.png` });
  console.log('BODY', (await page.locator('.o_action').innerText()).replace(/\n/g, ' | ').slice(0, 1500));
  await browser.close();
})().catch(e => { console.error('ERR', e.message); process.exit(1); });
