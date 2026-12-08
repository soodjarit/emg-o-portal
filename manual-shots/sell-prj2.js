const { open } = require('/root/.claude/skills/playwright-odoo/scripts/odoo_pw.js');
const path = require('path');
const OUT = path.join(__dirname, 'sell', 'img');
const BASE = 'https://eg-tst.mx-erp.com';
(async () => {
  const { browser, page } = await open({ baseUrl: BASE, db: 'eg-tst', company: 'Empire Granite' });
  await page.setViewportSize({ width: 1700, height: 1000 });
  const clean = () => page.evaluate(() => document.querySelectorAll('.o_notification').forEach(e => e.remove()));
  await page.goto(`${BASE}/odoo/action-stone_slab_inventory.action_stone_gantt`); await page.waitForTimeout(6000); await clean();
  await page.screenshot({ path: `${OUT}/prj-gantt.png` });
  console.log('GANTT', (await page.locator('body').innerText()).replace(/\n/g, ' | ').slice(0, 500));
  await page.goto(`${BASE}/odoo/action-sale.action_quotations_with_onboarding/2498`); await page.waitForSelector('.o_form_view'); await page.waitForTimeout(3500); await clean();
  await page.getByText('Tasks', { exact: false }).first().click(); await page.waitForTimeout(4000); await clean();
  await page.screenshot({ path: `${OUT}/prj-tasks.png` });
  console.log('URL', page.url());
  await browser.close();
})().catch(e => { console.error('ERR', e.message); process.exit(1); });
