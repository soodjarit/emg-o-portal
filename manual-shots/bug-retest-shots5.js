const { open } = require('/root/.claude/skills/playwright-odoo/scripts/odoo_pw.js');
const path = require('path');
const OUT = path.join(__dirname, 'bug', 'img');
const BASE = 'https://eg-tst.mx-erp.com';
(async () => {
  const { browser, page } = await open({ baseUrl: BASE, db: 'eg-tst', company: 'Empire Granite' });
  page.setDefaultTimeout(15000);
  await page.setViewportSize({ width: 1500, height: 800 });
  const clean = () => page.evaluate(() => document.querySelectorAll('.o_notification').forEach(e => e.remove()));
  await page.goto(`${BASE}/odoo/action-stock.action_picking_tree_all/3064`); await page.waitForTimeout(6000); await clean();
  await page.screenshot({ path: `${OUT}/bug14-2-after-validate.png` });
  await page.goto(`${BASE}/odoo/action-account.action_account_journal_form/10`); await page.waitForTimeout(8000); await clean();
  await page.getByRole('tab', { name: 'ตั้งค่าขั้นสูง' }).click().catch(() => {}); await page.waitForTimeout(1500);
  await page.screenshot({ path: `${OUT}/bug16-1-journal.png` });
  await browser.close();
})().catch(e => { console.error('ERR', e.message.slice(0, 300)); process.exit(1); });
