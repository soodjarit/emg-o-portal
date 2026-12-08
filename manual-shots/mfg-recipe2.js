const { open } = require('/root/.claude/skills/playwright-odoo/scripts/odoo_pw.js');
const path = require('path');
const OUT = path.join(__dirname, 'mfg', 'img');
const BASE = 'https://eg-tst.mx-erp.com';
(async () => {
  const { browser, page } = await open({ baseUrl: BASE, db: 'eg-tst', company: 'Empire Granite' });
  await page.setViewportSize({ width: 1700, height: 1000 });
  const clean = () => page.evaluate(() => document.querySelectorAll('.o_notification').forEach(e => e.remove()));
  await page.goto(`${BASE}/odoo/action-sale.action_quotations_with_onboarding/2467`); await page.waitForSelector('.o_form_view'); await page.waitForTimeout(3000); await clean();
  await page.locator('button[name="action_confirm"]:visible').first().click(); await page.waitForTimeout(3500);
  let n = 0;
  while (await page.locator('.modal').count() && n++ < 3) {
    await page.locator('.modal-content').last().screenshot({ path: `${OUT}/recipe-confirm-dialog${n}.png` });
    const b = page.locator('.modal footer button.btn-primary').first();
    console.log('DIALOG', n, (await page.locator('.modal-body').last().innerText()).slice(0, 200).replace(/\n/g, ' '), '| btn', await b.innerText());
    await b.click(); await page.waitForTimeout(4000);
  }
  await clean();
  await page.screenshot({ path: `${OUT}/recipe-so-confirmed.png`, clip: { x: 0, y: 0, width: 1500, height: 900 } });
  console.log('URL', page.url());
  await browser.close();
})().catch(e => { console.error('ERR', e.message); process.exit(1); });
