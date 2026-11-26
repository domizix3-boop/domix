const { chromium } = require('/root/projetos/lux/node_modules/playwright-core');
const sites = [
  ['essenza', 'https://essenzaestetica-three.vercel.app/'],
  ['lessense', 'https://l-essense-skin-clinic.vercel.app'],
  ['raiane', 'https://raianepsicologa.vercel.app'],
];
(async () => {
  const browser = await chromium.launch({ executablePath: require('fs').readdirSync('/root/.cache/ms-playwright/chromium-1140').length ? '/root/.cache/ms-playwright/chromium-1140/chrome-linux/chrome' : undefined });
  for (const [name, url] of sites) {
    const page = await browser.newPage({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 });
    await page.route('**/*', async r => { try { const resp = await r.fetch(); await r.fulfill({ response: resp }); } catch (e) { await r.abort(); } });
    await page.goto(url, { waitUntil: 'load', timeout: 60000 });
    await page.waitForTimeout(3500);
    await page.screenshot({ path: `shots/${name}.png` });
    console.log('ok', name);
    await page.close();
  }
  await browser.close();
})();
