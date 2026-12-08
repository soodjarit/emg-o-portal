const { open } = require('/root/.claude/skills/playwright-odoo/scripts/odoo_pw.js');
const path = require('path');
const OUT = path.join(__dirname, 'mfg', 'img');
const BASE = 'https://eg-tst.mx-erp.com';
(async () => {
  const { browser, page } = await open({ baseUrl: BASE, db: 'eg-tst', company: 'Empire Granite' });
  await page.setViewportSize({ width: 1700, height: 1000 });
  const clean = () => page.evaluate(() => document.querySelectorAll('.o_notification').forEach(e => e.remove()));
  await page.goto(`${BASE}/odoo/action-stock.action_picking_tree_all/3040`); await page.waitForSelector('.o_form_view'); await page.waitForTimeout(3500); await clean();
  await page.screenshot({ path: `${OUT}/del-1-before.png`, clip: { x: 0, y: 0, width: 1500, height: 800 } });
  await page.locator('button[name="button_validate"]:visible').first().click(); await page.waitForTimeout(4000);
  let n = 0;
  while (await page.locator('.modal').count() && n++ < 3) { console.log('MODAL', (await page.locator('.modal-body').last().innerText()).slice(0, 300), '|', (await page.locator('.modal footer button').allInnerTexts()).join('/')); await page.locator('.modal-content').last().screenshot({ path: `${OUT}/del-2-dialog${n}.png` }); await page.locator('.modal footer button.btn-primary').first().click(); await page.waitForTimeout(4000); }
  await clean();
  await page.screenshot({ path: `${OUT}/del-3-done.png`, clip: { x: 0, y: 0, width: 1500, height: 800 } });
  await browser.close();
})().catch(e => { console.error('ERR', e.message); process.exit(1); });
