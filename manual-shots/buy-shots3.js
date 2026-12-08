// BUY-1: receive 2 Blocks on receipt 3033 (single use: validates it)
const { open } = require('/root/.claude/skills/playwright-odoo/scripts/odoo_pw.js');
const path = require('path');
const OUT = path.join(__dirname, 'buy', 'img');
const BASE = 'https://eg-tst.mx-erp.com';
(async () => {
  const { browser, page } = await open({ baseUrl: BASE, db: 'eg-tst', company: 'Empire Granite' });
  await page.setViewportSize({ width: 1700, height: 1000 });
  await page.goto(`${BASE}/odoo/action-stock.action_picking_tree_all/3033`); await page.waitForSelector('.o_form_view');
  await page.getByText('รายละเอียด', { exact: true }).first().click(); await page.waitForSelector('.modal'); await page.waitForTimeout(1200);
  const modal = page.locator('.modal');
  const fill = async (row, vals) => {
    for (const [name, v] of Object.entries(vals)) {
      const cell = modal.locator('.o_data_row').nth(row).locator(`td[name="${name}"]`);
      await cell.click(); await page.waitForTimeout(200);
      await modal.locator('.o_data_row.o_selected_row').locator(`td[name="${name}"] input`).fill(String(v)); 
    }
  };
  await fill(0, { stone_block_length_m: 2.6, stone_block_width_m: 1.4, stone_block_height_m: 1.4, stone_delivery_ton: 12.8 });
  await modal.getByText('เพิ่มรายการ').click(); await page.waitForTimeout(500);
  await fill(1, { stone_block_length_m: 1.0, stone_block_width_m: 1.2, stone_block_height_m: 1.6, stone_delivery_ton: 4.9 });
  await modal.locator('.o_form_label').first().click(); await page.waitForTimeout(800);
  await modal.screenshot({ path: `${OUT}/receipt-details-filled.png` }); console.log('shot filled');
  await modal.getByRole('button', { name: 'บันทึก' }).click(); await page.waitForTimeout(1500);
  await page.getByRole('button', { name: 'ยืนยัน', exact: true }).first().click(); await page.waitForTimeout(5000);
  console.log('MODAL', await page.locator('.modal').count() ? await page.locator('.modal').innerText() : 'none');
  await page.evaluate(() => document.querySelectorAll('.o_notification').forEach(e => e.remove()));
  await page.screenshot({ path: `${OUT}/receipt-done.png`, clip: { x: 0, y: 0, width: 1110, height: 800 } }); console.log('shot done');
  await browser.close();
})().catch(e => { console.error('ERR', e.message); process.exit(1); });
