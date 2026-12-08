const { open } = require('/root/.claude/skills/playwright-odoo/scripts/odoo_pw.js');
const path = require('path');
const OUT = path.join(__dirname, 'acc', 'img');
const BASE = 'https://eg-tst.mx-erp.com';
(async () => {
  const { browser, page } = await open({ baseUrl: BASE, db: 'eg-tst', company: 'Empire Granite' });
  await page.setViewportSize({ width: 1700, height: 1000 });
  const clean = () => page.evaluate(() => document.querySelectorAll('.o_notification').forEach(e => e.remove()));
  const pay = async (action, id, tag, amount) => {
    await page.goto(`${BASE}/odoo/action-${action}/${id}`); await page.waitForSelector('.o_form_view'); await page.waitForTimeout(3500); await clean();
    await page.screenshot({ path: `${OUT}/${tag}-before.png`, clip: { x: 0, y: 0, width: 1500, height: 850 } });
    await page.locator('button[name="action_register_payment"]:visible').first().click(); await page.waitForSelector('.modal'); await page.waitForTimeout(1500);
    if (amount) {
      const inp = page.locator('.modal [name="amount"] input').first();
      await inp.click(); await inp.fill(String(amount)); await page.keyboard.press('Tab'); await page.waitForTimeout(1000);
    }
    await page.locator('.modal-content').last().screenshot({ path: `${OUT}/${tag}-dialog.png` });
    console.log(tag, 'DIALOG', (await page.locator('.modal-body').last().innerText()).replace(/\n/g, ' | ').slice(0, 400));
    await page.locator('.modal footer button.btn-primary').first().click(); await page.waitForTimeout(4000); await clean();
    await page.screenshot({ path: `${OUT}/${tag}-after.png`, clip: { x: 0, y: 0, width: 1500, height: 850 } });
  };
  await pay('account.action_move_out_invoice_type', 2638, 'pay-cust');
  await pay('account.action_move_in_invoice_type', 2644, 'pay-vendor', 20000);
  await browser.close();
})().catch(e => { console.error('ERR', e.message); process.exit(1); });
