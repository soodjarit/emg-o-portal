const { open } = require('/root/.claude/skills/playwright-odoo/scripts/odoo_pw.js');
const path = require('path');
const OUT = path.join(__dirname, 'bug', 'img');
const BASE = 'https://eg-tst.mx-erp.com';
(async () => {
  const { browser, page } = await open({ baseUrl: BASE, db: 'eg-tst', company: 'Empire Granite' });
  page.setDefaultTimeout(15000);
  await page.setViewportSize({ width: 1500, height: 950 });
  await page.goto(`${BASE}/odoo/action-mrp.mrp_production_action/2428`); await page.waitForTimeout(6000);
  await page.locator('a.nav-link:has-text("เศษที่เหลือ")').first().click(); await page.waitForTimeout(1500);
  console.log('ALERT', (await page.locator('.alert-warning').allInnerTexts()).join(' | ').slice(0,300));
  await page.locator('button:has-text("เพิ่มเศษจากพื้นที่ที่เหลือ")').first().click(); await page.waitForTimeout(2500);
  console.log('ROWS', await page.locator('.o_data_row').count(), 'ALERT after', await page.locator('.alert-warning').count());
  await page.screenshot({ path: OUT + '/al101-1-offcut-button.png' });
  // discard to leave data unchanged
  await page.locator('button.o_form_button_cancel').first().click().catch(()=>{}); await page.waitForTimeout(1000);
  await browser.close();
})().catch(e => { console.error('ERR', e.message.slice(0, 300)); process.exit(1); });
