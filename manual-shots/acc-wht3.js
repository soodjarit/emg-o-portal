const { open } = require('/root/.claude/skills/playwright-odoo/scripts/odoo_pw.js');
const path = require('path');
const OUT = path.join(__dirname, 'acc', 'img');
const BASE = 'https://eg-tst.mx-erp.com';
(async () => {
  const { browser, page } = await open({ baseUrl: BASE, db: 'eg-tst', company: 'Empire Granite' });
  await page.setViewportSize({ width: 1700, height: 1000 });
  const clean = () => page.evaluate(() => document.querySelectorAll('.o_notification').forEach(e => e.remove()));
  await page.goto(`${BASE}/odoo/action-account_reports.action_account_report_gt`); await page.waitForTimeout(7000); await clean();
  await page.screenshot({ path: `${OUT}/wht-tax-report.png` });
  console.log('CP', (await page.locator('.o_control_panel').innerText()).replace(/\n/g, ' | ').slice(0, 400));
  const sel = page.locator('.o_control_panel button, .o_control_panel .dropdown-toggle').filter({ hasText: /รายงาน:/ });
  console.log('SEL', await sel.count());
  if (await sel.count()) { await sel.first().click(); await page.waitForTimeout(1000); console.log('ITEMS', JSON.stringify(await page.locator('.dropdown-menu:visible .dropdown-item').allInnerTexts())); await page.screenshot({ path: `${OUT}/wht-tax-variants.png` });
    await page.locator('.dropdown-menu:visible .dropdown-item').filter({ hasText: 'ภ.ง.ด. 3' }).first().click(); await page.waitForTimeout(6000); await clean();
    const per = page.locator('.o_control_panel button').filter({ hasText: /พ.ย. 2026|2026/ }).first(); console.log('PERIOD', await per.innerText()); await per.click(); await page.waitForTimeout(800); console.log('PITEMS', JSON.stringify(await page.locator('.dropdown-menu:visible').allInnerTexts()).slice(0, 400)); await page.locator('.dropdown-menu:visible').getByText('เดือน', {exact:true}).first().click(); await page.waitForTimeout(800); console.log('MON', JSON.stringify(await page.locator('.dropdown-menu:visible .dropdown-item').allInnerTexts()).slice(0,500)); await page.locator('.dropdown-menu:visible .dropdown-item').filter({ hasText: /ธ.ค./ }).first().click(); await page.waitForTimeout(6000); await clean(); await page.screenshot({ path: `${OUT}/wht-pnd3.png` }); console.log('BODY', (await page.locator('.o_content').innerText()).replace(/\n/g,' | ').slice(0,600)); }
  await browser.close();
})().catch(e => { console.error('ERR', e.message); process.exit(1); });
