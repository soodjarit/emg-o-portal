const { open } = require('/root/.claude/skills/playwright-odoo/scripts/odoo_pw.js');
const path = require('path');
const OUT = path.join(__dirname, 'setup', 'img');
const BASE = 'https://eg-tst.mx-erp.com';
const NOPRICE = process.argv[2]; // SO id for the "no price at all" quote, optional
(async () => {
  const { browser, page } = await open({ baseUrl: BASE, db: 'eg-tst', company: 'Empire Granite' });
  await page.setViewportSize({ width: 1800, height: 1250 });
  const clean = () => page.evaluate(() => document.querySelectorAll('.o_notification').forEach(e => e.remove()));
  const so = async (id, file) => {
    await page.goto(`${BASE}/odoo/action-sale.action_quotations_with_onboarding/${id}`);
    await page.waitForSelector('.o_form_view', { timeout: 20000 }); await page.waitForTimeout(3500); await clean();
    console.log('SO', id, (await page.locator('.o_field_widget[name=order_line]').innerText()).replace(/\n/g, ' | ').slice(0, 400));
    await page.screenshot({ path: `${OUT}/${file}` });
  };
  if (NOPRICE === 'vip') { await so(2515, 'pl-quote-vip.png'); await browser.close(); return; }
  if (NOPRICE) { await so(NOPRICE, 'price-4-noprice.png'); await browser.close(); return; }
  if (process.argv[2] === 'vip') { await so(2515, 'pl-quote-vip.png'); await browser.close(); return; }
  await page.goto(`${BASE}/odoo/action-stone_slab_inventory.action_stone_material/5315`);
  await page.waitForSelector('.o_form_view', { timeout: 20000 }); await page.waitForTimeout(3500); await clean();
  const h = page.getByText('ขั้นตอนที่ 3.1').first();
  console.log('H', await h.count());
  await h.evaluate(e => e.scrollIntoView({ block: 'start' })); await page.waitForTimeout(800);
  await page.screenshot({ path: `${OUT}/price-table.png` });
  await so(2514, 'price-3-quote-table.png');
  await so(2515, 'pl-quote-vip.png');
  await so(2516, 'pl-quote-fixed.png');
  await page.goto(`${BASE}/odoo/action-product.product_pricelist_action2`); await page.waitForSelector('.o_list_view', { timeout: 20000 }); await page.waitForTimeout(2500); await clean();
  await page.screenshot({ path: `${OUT}/pl-list.png`, clip: { x: 0, y: 0, width: 1500, height: 450 } });
  await browser.close();
})().catch(e => { console.error('ERR', e.message); process.exit(1); });
