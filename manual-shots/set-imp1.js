const { open } = require('/root/.claude/skills/playwright-odoo/scripts/odoo_pw.js');
const path = require('path');
const OUT = path.join(__dirname, 'setup', 'img');
const BASE = 'https://eg-tst.mx-erp.com';
(async () => {
  const { browser, page } = await open({ baseUrl: BASE, db: 'eg-tst', company: 'Empire Granite' });
  await page.setViewportSize({ width: 1700, height: 1000 });
  const clean = () => page.evaluate(() => document.querySelectorAll('.o_notification').forEach(e => e.remove()));
  await page.goto(`${BASE}/odoo/action-stone_slab_inventory.action_stone_setup_import`); await page.waitForTimeout(5000); await clean();
  await page.screenshot({ path: `${OUT}/imp-1-upload.png` });
  console.log('BODY', (await page.locator('.o_form_view, .modal').first().innerText()).replace(/\n/g, ' | ').slice(0, 800));
  console.log('BTN', JSON.stringify(await page.locator('button:visible').allInnerTexts()));
  await browser.close();
})().catch(e => { console.error('ERR', e.message); process.exit(1); });
