const { open } = require('/root/.claude/skills/playwright-odoo/scripts/odoo_pw.js');
const path = require('path');
const OUT = path.join(__dirname, 'bug', 'img');
const BASE = 'https://eg-tst.mx-erp.com';
(async () => {
  const { browser, page } = await open({ baseUrl: BASE, db: 'eg-tst', company: 'Empire Granite' });
  page.setDefaultTimeout(15000);
  await page.setViewportSize({ width: 1500, height: 1100 });
  await page.goto(`${BASE}/odoo/action-stone_slab_inventory.action_stone_dashboard`); await page.waitForTimeout(9000);
  await page.evaluate(() => document.querySelectorAll('.o_notification').forEach(e => e.remove()));
  const el = page.locator('.stone_project_row').first();
  console.log('ROWS', await page.locator('.stone_project_row').count());
  await el.scrollIntoViewIfNeeded();
  const box = page.locator('.stone_project_row').first().locator('xpath=ancestor::*[contains(@class,"stone_switch") or contains(@class,"stone_mode")][1]');
  await page.screenshot({ path: `${OUT}/al95-1-project-bar.png` });
  console.log('TXT', (await page.locator('.stone_project_row').first().innerText()).replace(/\n/g,' | '));
  await browser.close();
})().catch(e => { console.error('ERR', e.message.slice(0, 300)); process.exit(1); });
