const { open } = require('/root/.claude/skills/playwright-odoo/scripts/odoo_pw.js');
const path = require('path');
const OUT = path.join(__dirname, 'acc', 'img');
const BASE = 'https://eg-tst.mx-erp.com';
(async () => {
  const { browser, page } = await open({ baseUrl: BASE, db: 'eg-tst', company: 'Empire Granite' });
  await page.setViewportSize({ width: 1700, height: 1000 });
  const clean = () => page.evaluate(() => document.querySelectorAll('.o_notification').forEach(e => e.remove()));
  await page.goto(`${BASE}/odoo/action-account_accountant.action_bank_statement_line_transactions_kanban?active_id=14`);
  await page.waitForTimeout(4000); await clean();
  await page.locator(".o_kanban_record").nth(0).locator("button:has(.fa-ellipsis-v), .o_dropdown_kanban, .dropdown-toggle").first().click().catch(e=>console.log("noddd")); await page.locator(".dropdown-menu").getByText("กระทบยอด").click(); await page.waitForTimeout(4000);
  await page.screenshot({ path: `${OUT}/bank-3-widget.png` });
  await page.locator('.modal tr.o_data_row', {hasText:'PBNK1/2026/00002'}).first().locator('input[type=checkbox]').check(); await page.waitForTimeout(500);
  await page.locator('.modal footer button', {hasText:'เลือก'}).click(); await page.waitForTimeout(4000); await clean();
  await page.screenshot({ path: `${OUT}/bank-4-after.png` });
  console.log('BODY', (await page.locator('body').innerText()).slice(0, 1500).replace(/\n/g, ' | '));
  await browser.close();
})().catch(e => { console.error('ERR', e.message); process.exit(1); });
