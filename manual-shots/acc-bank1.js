const { open } = require('/root/.claude/skills/playwright-odoo/scripts/odoo_pw.js');
const path = require('path');
const OUT = path.join(__dirname, 'acc', 'img');
const BASE = 'https://eg-tst.mx-erp.com';
(async () => {
  const { browser, page } = await open({ baseUrl: BASE, db: 'eg-tst', company: 'Empire Granite' });
  await page.setViewportSize({ width: 1700, height: 1000 });
  const clean = () => page.evaluate(() => document.querySelectorAll('.o_notification').forEach(e => e.remove()));
  await page.goto(`${BASE}/odoo/action-account_accountant.action_bank_statement_line_transactions?active_id=14`);
  await page.waitForTimeout(5000); await clean();
  console.log('URL', page.url());
  await page.screenshot({ path: `${OUT}/bank-1-list.png`, clip: { x: 0, y: 0, width: 1700, height: 900 } });
  await page.locator("text=See technical details").click().catch(()=>{}); await page.waitForTimeout(800); console.log("BODY", (await page.locator("body").innerText()).slice(0, 1200).replace(/\n/g, " | "));
  await browser.close();
})().catch(e => { console.error('ERR', e.message); process.exit(1); });
