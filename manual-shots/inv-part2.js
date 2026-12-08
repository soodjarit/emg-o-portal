const { open } = require('/root/.claude/skills/playwright-odoo/scripts/odoo_pw.js');
const path = require('path');
const OUT = path.join(__dirname, 'inv', 'img');
const BASE = 'https://eg-tst.mx-erp.com';
(async () => {
  const { browser, page } = await open({ baseUrl: BASE, db: 'eg-tst', company: 'Empire Granite' });
  await page.setViewportSize({ width: 1700, height: 1000 });
  const clean = () => page.evaluate(() => document.querySelectorAll('.o_notification').forEach(e => e.remove()));
  await page.goto(`${BASE}/odoo/action-stock.action_picking_tree_all/3042`); await page.waitForSelector('.o_form_view'); await page.waitForTimeout(3500); await clean();
  await page.locator('.o_form_statusbar button:visible, .o_statusbar_buttons button:visible', { hasText: 'ส่งคืน' }).first().click(); await page.waitForSelector('.modal'); await page.waitForTimeout(1500);
  await page.locator('.modal-content').last().screenshot({ path: OUT + '/ret-0.png' }); const q = page.locator('.modal .o_field_cell[name="quantity"]').first(); await q.click(); await page.waitForTimeout(400); const qi = page.locator('.modal [name="quantity"] input').first();
  await qi.fill('1'); await page.keyboard.press('Tab'); await page.waitForTimeout(800);
  await page.locator('.modal-content').last().screenshot({ path: `${OUT}/ret-1-dialog.png` });
  console.log('DIALOG', (await page.locator('.modal-body').last().innerText()).replace(/\n/g, ' | ').slice(0, 300), '| btns', (await page.locator('.modal footer button').allInnerTexts()).join(' / '));
  await page.locator('.modal footer button.btn-primary').first().click(); await page.waitForTimeout(4000); await clean();
  await page.screenshot({ path: `${OUT}/ret-2-picking.png`, clip: { x: 0, y: 0, width: 1500, height: 800 } });
  console.log('URL', page.url());
  await page.locator('button[name="button_validate"]:visible').first().click(); await page.waitForTimeout(4000);
  while (await page.locator('.modal').count()) { console.log('EXTRA', (await page.locator('.modal-body').last().innerText()).slice(0, 200)); await page.locator('.modal footer button.btn-primary').first().click(); await page.waitForTimeout(3500); }
  await clean();
  await page.screenshot({ path: `${OUT}/ret-3-done.png`, clip: { x: 0, y: 0, width: 1500, height: 800 } });
  await browser.close();
})().catch(e => { console.error('ERR', e.message); process.exit(1); });
