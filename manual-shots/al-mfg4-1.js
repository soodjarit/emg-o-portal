const { open } = require('/root/.claude/skills/playwright-odoo/scripts/odoo_pw.js');
const path = require('path');
const OUT = path.join(__dirname, 'mfg', 'img');
const BASE = 'https://eg-tst.mx-erp.com';
(async () => {
  const { browser, page } = await open({ baseUrl: BASE, db: 'eg-tst', company: 'Empire Granite' });
  await page.setViewportSize({ width: 1700, height: 1000 });
  const clean = () => page.evaluate(() => document.querySelectorAll('.o_notification').forEach(e => e.remove()));
  await page.goto(`${BASE}/odoo/action-sale.action_quotations_with_onboarding/2513`); await page.waitForSelector('.o_form_view'); await page.waitForTimeout(3000); await clean();
  await page.screenshot({ path: `${OUT}/recipe-so-draft.png`, clip: { x: 0, y: 0, width: 1500, height: 800 } });
  await page.locator('button[name="action_open_load_boq_wizard"]').first().click({ force: true }); await page.waitForSelector('.modal'); await page.waitForTimeout(1200);
  const inp = page.locator('.modal [name="boq_document_id"] input').first();
  await inp.click(); await inp.fill('BOQ69120010'); await page.waitForTimeout(1500);
  await page.locator('.o-autocomplete--dropdown-item', { hasText: 'BOQ69120010', hasNotText: 'Create' }).first().click(); await page.waitForTimeout(800);
  await page.locator('.modal-content').last().screenshot({ path: `${OUT}/recipe-load-wizard.png` });
  await page.locator('.modal footer button.btn-primary').first().click(); await page.waitForTimeout(3000); await clean();
  await page.screenshot({ path: `${OUT}/recipe-so-loaded.png`, clip: { x: 0, y: 0, width: 1500, height: 800 } });
  await page.locator('button[name="action_view_stone_recipe"]').first().click({ force: true }); await page.waitForTimeout(3000); await clean();
  await page.screenshot({ path: `${OUT}/recipe-view.png` });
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
