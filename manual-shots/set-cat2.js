const { open } = require('/root/.claude/skills/playwright-odoo/scripts/odoo_pw.js');
const path = require('path');
const OUT = path.join(__dirname, 'setup', 'img');
const BASE = 'https://eg-tst.mx-erp.com';
(async () => {
  const { browser, page } = await open({ baseUrl: BASE, db: 'eg-tst', company: 'Empire Granite' });
  await page.setViewportSize({ width: 740, height: 1100 });
  const clean = () => page.evaluate(() => document.querySelectorAll('.o_notification').forEach(e => e.remove()));
  await page.goto(`${BASE}/odoo/action-sale.action_quotations_with_onboarding/2486`);
  await page.waitForSelector('.o_form_view', { timeout: 20000 }); await page.waitForTimeout(3000); await clean();
  await page.waitForTimeout(500); await page.locator('.o_kanban_record:not(.o_kanban_ghost)').first().click(); await page.waitForTimeout(2500);
  await page.screenshot({ path: `${OUT}/cat-3-so.png` });
  await page.getByText('ใช้ราคาแนะนำ', {exact:true}).click(); await page.waitForTimeout(2000); await page.screenshot({ path: `${OUT}/cat-4-used.png` });
  console.log('MODAL', await page.locator('.modal').count(), 'SUGG', await page.getByText('ราคาแนะนำ').count());
  await browser.close();
})().catch(e => { console.error('ERR', e.message); process.exit(1); });
