const { open } = require('/root/.claude/skills/playwright-odoo/scripts/odoo_pw.js');
const path = require('path');
const OUT = path.join(__dirname, 'bug', 'img');
const BASE = 'https://eg-tst.mx-erp.com';
(async () => {
  const { browser, page } = await open({ baseUrl: BASE, db: 'eg-tst', company: 'Empire Granite' });
  page.setDefaultTimeout(15000);
  await page.setViewportSize({ width: 1500, height: 900 });
  const clean = () => page.evaluate(() => document.querySelectorAll('.o_notification').forEach(e => e.remove()));
  await page.goto(`${BASE}/odoo/action-stone_slab_inventory.action_stone_gantt`); await page.waitForTimeout(8000); await clean();
  await page.screenshot({ path: `${OUT}/al98-1-gantt.png` });
  console.log('TXT', (await page.locator('.o_action').innerText()).replace(/\n/g, ' | ').slice(0, 700));
  const bars = page.locator('#stone-gantt-container .bar-wrapper');
  console.log('BARS', await bars.count());
  await browser.close();
})().catch(e => { console.error('ERR', e.message.slice(0, 300)); process.exit(1); });
