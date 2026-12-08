const { open } = require('/root/.claude/skills/playwright-odoo/scripts/odoo_pw.js');
const path = require('path');
const OUT = path.join(__dirname, 'acc', 'img');
const BASE = 'https://eg-tst.mx-erp.com';
(async () => {
  const { browser, page } = await open({ baseUrl: BASE, db: 'eg-tst', company: 'Empire Granite' });
  await page.setViewportSize({ width: 1700, height: 1000 });
  const clean = () => page.evaluate(() => document.querySelectorAll('.o_notification').forEach(e => e.remove()));
  await page.goto(`${BASE}/odoo/action-account.action_move_in_invoice_type/2665`); await page.waitForSelector('.o_form_view'); await page.waitForTimeout(3500); await clean();
  await page.screenshot({ path: `${OUT}/wht-bill.png`, clip: { x: 0, y: 0, width: 1500, height: 1000 } });
  console.log('BTN', JSON.stringify(await page.locator('.o_statusbar_buttons button:visible, .o_form_statusbar button:visible').allInnerTexts()));
  const b = page.locator('button[name="action_print_wht_certificate"]:visible');
  console.log('WHTBTN', await b.count(), await b.count() ? await b.first().innerText() : '');
  if (await b.count()) {
    const dl = page.waitForEvent('download', { timeout: 15000 }).catch(() => null);
    const pop = page.context().waitForEvent('page', { timeout: 15000 }).catch(() => null);
    await b.first().click(); await page.waitForTimeout(6000);
    const d = await dl; const p = await pop;
    console.log('DL', d ? d.suggestedFilename() : null, 'POP', p ? p.url() : null);
    if (d) await d.saveAs(`${OUT}/wht-cert.pdf`);
    await clean();
    await page.screenshot({ path: `${OUT}/wht-bill-after.png`, clip: { x: 0, y: 0, width: 1500, height: 500 } });
  }
  await browser.close();
})().catch(e => { console.error('ERR', e.message); process.exit(1); });
