// SELL-3 screenshots (sale of cut-to-size FG). Mutates sample SO FGSO on eg-tst (confirms it) — once per SO.
const { open } = require('/root/.claude/skills/playwright-odoo/scripts/odoo_pw.js');
const path = require('path');
const OUT = path.join(__dirname, 'sell', 'img');
const BASE = 'https://eg-tst.mx-erp.com', FGSO = 2461;
(async () => {
  const { browser, page } = await open({ baseUrl: BASE, db: 'eg-tst', company: 'Empire Granite' });
  await page.setViewportSize({ width: 1700, height: 1000 });
  const shot = async (n) => { await page.waitForTimeout(1500); await page.evaluate(() => document.querySelectorAll('.o_notification').forEach(e => e.remove())); await page.screenshot({ path: `${OUT}/${n}.png`, clip: { x: 0, y: 0, width: 1110, height: 1000 } }); console.log('shot', n); };
  await page.goto(`${BASE}/odoo/action-sale.action_quotations_with_onboarding/${FGSO}`); await page.waitForSelector('.o_form_view');
  await shot('fg-line');
  await page.getByRole('button', { name: 'ยืนยัน', exact: true }).first().click(); await page.waitForTimeout(3000);
  if (await page.locator('.modal').count()) { console.log('MODAL', await page.locator('.modal').innerText()); await page.locator('.modal').getByRole('button', { name: /Confirm ต่อ/ }).click(); await page.waitForTimeout(3000); }
  await shot('fg-confirmed');
  await browser.close();
})().catch(e => { console.error('ERR', e.message); process.exit(1); });
