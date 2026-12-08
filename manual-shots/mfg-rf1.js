const { open } = require('/root/.claude/skills/playwright-odoo/scripts/odoo_pw.js');
const path = require('path');
const OUT = path.join(__dirname, 'mfg', 'img');
const BASE = 'https://eg-tst.mx-erp.com';
(async () => {
  const { browser, page } = await open({ baseUrl: BASE, db: 'eg-tst', company: 'Empire Granite' });
  await page.setViewportSize({ width: 1700, height: 1350 });
  const clean = () => page.evaluate(() => document.querySelectorAll('.o_notification').forEach(e => e.remove()));
  await page.goto(`${BASE}/odoo/action-mrp.mrp_production_action`);
  await page.waitForSelector('.o_list_view', { timeout: 20000 }); await page.waitForTimeout(2500);
  await page.getByRole('button', { name: 'สร้างงานผลิต' }).click();
  await page.waitForSelector('.modal'); await page.waitForTimeout(1500);
  await page.locator('.modal').getByText('ทำผิว Slab ใหม่').first().click(); await page.waitForTimeout(1000);
  await page.screenshot({ path: `${OUT}/rf-1-wizard.png` });
  await page.locator('#refinish_finish_0').click(); await page.waitForTimeout(800); await page.screenshot({path: OUT+'/rf-dd.png'}); await page.locator('.o_select_menu_menu, .o-dropdown--menu').getByText('Honed', {exact:true}).click();
  await page.waitForTimeout(500);
  await page.screenshot({ path: `${OUT}/rf-2-wizard-honed.png` });
  await page.getByRole('button', { name: 'เริ่มงาน' }).click();
  await page.waitForSelector('.o_form_view'); await page.waitForTimeout(3000); await clean();
  await page.screenshot({ path: `${OUT}/rf-3-mo-new.png` });
  const tab = page.getByRole('tab', {name:'Slab ต้นทาง'}); if (await tab.count()) await tab.click();
  await page.getByText('เพิ่มรายการ').last().click(); await page.waitForTimeout(800);
  for (const lot of ['BLK-26-1756-003','BLK-26-1756-004']) {
    const inp = page.locator('.o_data_row.o_selected_row input').first();
    await inp.fill(lot); await page.waitForTimeout(1500);
    await page.locator('.ui-menu-item-wrapper').first().click(); await page.waitForTimeout(800);
    if (lot.endsWith('003')) { await page.getByText('เพิ่มรายการ').last().click(); await page.waitForTimeout(800); }
  }
  await page.locator('.o_form_view').click({position:{x:900,y:200}}); await page.waitForTimeout(1000); await clean();
  await page.screenshot({ path: `${OUT}/rf-4-lines.png` });
  await page.getByRole('button', {name:'ยืนยัน', exact:true}).click(); await page.waitForTimeout(4000); await clean();
  await page.screenshot({ path: `${OUT}/rf-5-confirmed.png` });
  console.log('URL', page.url(), JSON.stringify(await page.locator('.o_statusbar_buttons button').allInnerTexts()));
  await browser.close();
})().catch(e => { console.error('ERR', e.message); process.exit(1); });
