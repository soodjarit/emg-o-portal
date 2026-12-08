const { open } = require('/root/.claude/skills/playwright-odoo/scripts/odoo_pw.js');
const path = require('path');
const OUT = path.join(__dirname, 'mfg', 'img');
const BASE = 'https://eg-tst.mx-erp.com';
(async () => {
  const { browser, page } = await open({ baseUrl: BASE, db: 'eg-tst', company: 'Empire Granite' });
  await page.setViewportSize({ width: 1700, height: 1000 });
  await page.goto(`${BASE}/odoo/action-sale.action_quotations_with_onboarding/2463`); await page.waitForSelector('.o_form_view'); await page.waitForTimeout(3000);
  await page.evaluate(() => document.querySelectorAll('.o_notification').forEach(e => e.remove()));
  
  const b = page.locator('button[name="action_open_produce_fg_wizard"]').first();
  console.log('BOM BTN', await b.count());
  if (await b.count()) { await b.click(); await page.waitForSelector('.modal'); await page.waitForTimeout(1200);
    await page.screenshot({ path: `${OUT}/custom-bom-wizard-empty.png` }); }
  await browser.close();
})().catch(e => { console.error('ERR', e.message); process.exit(1); });
