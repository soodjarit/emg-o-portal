const { open } = require('/root/.claude/skills/playwright-odoo/scripts/odoo_pw.js');
const path = require('path');
const OUT = path.join(__dirname, 'mfg', 'img');
const BASE = 'https://eg-tst.mx-erp.com';
(async () => {
  const { browser, page } = await open({ baseUrl: BASE, db: 'eg-tst', company: 'Empire Granite' });
  await page.setViewportSize({ width: 1700, height: 1000 });
  await page.goto(`${BASE}/odoo/action-sale.action_quotations_with_onboarding/2463`); await page.waitForSelector('.o_form_view'); await page.waitForTimeout(3000);
  await page.evaluate(() => document.querySelectorAll('.o_notification').forEach(e => e.remove()));
  await page.screenshot({ path: `${OUT}/custom-so-draft.png`, clip: { x: 0, y: 0, width: 1500, height: 800 } });
  await page.locator('button[name="action_confirm"]:visible').first().click();
  await page.waitForSelector('.modal', { timeout: 10000 }); await page.waitForTimeout(1200);
  await page.screenshot({ path: `${OUT}/custom-confirm-wizard.png` });
  await browser.close();
})().catch(e => { console.error('ERR', e.message); process.exit(1); });
