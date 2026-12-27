// Renders the 1200×630 share cards in public/og/ with the site's fonts and characters.
// Needs playwright-core and a Chrome or Chromium:
//   PLAYWRIGHT_CORE=/path/to/playwright-core CHROME_PATH=/path/to/chrome node scripts/og.mjs
// Add a line to `cards` for each new project (its art file is src/assets/art/<art>.png).
import { readFileSync } from 'node:fs';

const { chromium } = await import(process.env.PLAYWRIGHT_CORE ?? 'playwright-core');
const cards = [
  { file: 'home', name: 'm314', line: 'Tools for video and subtitles', art: 'hero', wide: true },
  { file: 'm314dl', name: 'm314dl', line: 'HLS and DASH downloader with CENC and cbcs decryption', art: 'dl' },
  { file: 'm314ss', name: 'm314ss', line: 'Checks a subtitle against the audio, then syncs it', art: 'ss' },
  { file: 'subapi', name: 'subapi', line: 'SubDL, Wyzie and OpenSubtitles from Go', art: 'api' },
  { file: 'pivana', name: 'pivana', line: 'The panel for a streaming service you run yourself', art: 'pivana' },
];
const logo = `<svg viewBox="-40 -50 200 200" width="56" height="56"><rect x="-40" y="-50" width="200" height="200" rx="46" fill="#100f11"/><path fill="#ec92e5" d="M0 0H120V22H0Z M24 22H46V100H24Z M74 22H96V70A8 8 0 0 0 104 78H120V100H104A30 30 0 0 1 74 70Z"/></svg>`;
const page = (c) => `<!doctype html><html><head>
<link href="https://fonts.googleapis.com/css2?family=Bowlby+One&family=Bricolage+Grotesque:opsz,wght@12..96,500..800&display=block" rel="stylesheet">
<style>
  * { margin: 0; box-sizing: border-box; }
  body { width: 1200px; height: 630px; overflow: hidden; color: #fdfbfd; font-family: 'Bricolage Grotesque', sans-serif;
    background: #232224; display: grid; grid-template-columns: ${c.wide ? '500px' : '600px'} 1fr; padding: 0 48px 0 80px; }
  div:first-of-type { padding-top: 96px; }
  h1 { font-family: 'Bowlby One', sans-serif; font-weight: 400; font-size: ${c.name.length > 4 ? 120 : 168}px; line-height: 0.95;
    color: #ec92e5; -webkit-text-stroke: 0.09em #100f11; paint-order: stroke fill; text-shadow: 0.05em 0.07em 0 #a9489f; }
  p { margin-top: 28px; font-size: 46px; font-weight: 800; line-height: 1.08; letter-spacing: -0.03em; max-width: 540px; }
  .site { position: absolute; left: 80px; bottom: 56px; display: flex; align-items: center; gap: 16px; font-size: 30px; font-weight: 700; color: #d2ccd1; }
  img { width: 100%; height: 500px; object-fit: contain; object-position: 50% 100%; align-self: end; }
</style></head><body>
  <div><h1>${c.name}</h1><p>${c.line}</p></div>
  <img src="data:image/png;base64,${readFileSync(`src/assets/art/${c.art}.png`).toString('base64')}">
  <div class="site">${logo}m314.dev</div>
</body></html>`;

const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH });
const tab = await browser.newPage({ viewport: { width: 1200, height: 630 } });
for (const c of cards) {
  await tab.setContent(page(c), { waitUntil: 'networkidle' });
  await tab.evaluate(() => document.fonts.ready);
  await tab.screenshot({ path: `public/og/${c.file}.png` });
  console.log(`public/og/${c.file}.png`);
}
await browser.close();
