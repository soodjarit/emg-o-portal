const { open } = require('/root/.claude/skills/playwright-odoo/scripts/odoo_pw.js');
const path = require('path');
const OUT = path.join(__dirname, 'setup', 'img');
const BASE = 'https://eg-tst.mx-erp.com';
(async () => {
  const { browser, page } = await open({ baseUrl: BASE, db: 'eg-tst', company: 'Empire Granite' });
  page.setDefaultTimeout(15000);
  await page.setViewportSize({ width: 1500, height: 1000 });
  const clean = () => page.evaluate(() => document.querySelectorAll('.o_notification').forEach(e => e.remove()));
  await page.goto(`${BASE}/odoo/action-stone_slab_inventory.action_stone_setup_import`); await page.waitForTimeout(5000); await clean();
  await page.locator('input[type=file]').first().setInputFiles('/tmp/claude-0/s/949213052403/scratchpad/imp.xlsx'); await page.waitForTimeout(2500);
  console.log('BTN', JSON.stringify(await page.locator('button:visible').allInnerTexts()));
  await page.locator('button:has-text("ตรวจไฟล์"), button:has-text("ตรวจสอบ"), button:has-text("Preview"), button:has-text("อ่านไฟล์")').first().click(); await page.waitForTimeout(4000); await clean();
  await page.screenshot({ path: `${OUT}/imp-2-preview.png` });
  console.log('FORM', (await page.locator('.modal, .o_form_view').first().innerText()).replace(/\n/g,' | ').slice(0,900));
  await browser.close();
})().catch(e => { console.error('ERR', e.message.slice(0, 400)); process.exit(1); });
