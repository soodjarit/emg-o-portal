const { open } = require('/root/.claude/skills/playwright-odoo/scripts/odoo_pw.js');
const path = require('path');
const OUT = path.join(__dirname, 'acc', 'img');
const BASE = 'https://eg-tst.mx-erp.com';
(async () => {
  const { browser, page } = await open({ baseUrl: BASE, db: 'eg-tst', company: 'Empire Granite' });
  await page.setViewportSize({ width: 1700, height: 1000 });
  const clean = () => page.evaluate(() => document.querySelectorAll('.o_notification').forEach(e => e.remove()));
  await page.goto(`${BASE}/odoo/action-account.action_move_out_invoice_type/2647`); await page.waitForSelector('.o_form_view'); await page.waitForTimeout(3500); await clean();
  await page.screenshot({ path: `${OUT}/cn-1-invoice.png`, clip: { x: 0, y: 0, width: 1500, height: 800 } });
  await page.locator('.o_form_statusbar button:visible', { hasText: 'ใบลดหนี้' }).first().click(); await page.waitForSelector('.modal'); await page.waitForTimeout(1500);
  await page.locator('.modal-content').last().screenshot({ path: `${OUT}/cn-2-dialog.png` });
  console.log('DIALOG', (await page.locator('.modal-body').last().innerText()).replace(/\n/g, ' | ').slice(0, 300), '| btns', (await page.locator('.modal footer button').allInnerTexts()).join(' / '));
  await page.locator('.modal footer button.btn-primary').first().click(); await page.waitForTimeout(4000); await clean();
  await page.screenshot({ path: `${OUT}/cn-3-draft.png`, clip: { x: 0, y: 0, width: 1500, height: 850 } });
  console.log('URL', page.url());
  await browser.close();
})().catch(e => { console.error('ERR', e.message); process.exit(1); });
