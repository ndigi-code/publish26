// Share image (1200×630) in the AI Projects Lab style: white, Playfair Display, red accent.
// Run with: NODE_PATH="$(npm root -g)" FONTS_DIR=... node _tools/og.js "<Tag>" "<Title>" <slug>/og.png
// FONTS_DIR: a node_modules folder with @fontsource/playfair-display@5.1.0 and @fontsource/dm-sans@5.1.0 installed.
const { chromium } = require('playwright');
const fs = require('fs');
const [kicker, title, out] = process.argv.slice(2);
const F = process.env.FONTS_DIR;
const b64 = p => fs.readFileSync(F + p).toString('base64');
const PF = b64('/@fontsource/playfair-display/files/playfair-display-latin-400-normal.woff2');
const DM = b64('/@fontsource/dm-sans/files/dm-sans-latin-500-normal.woff2');
const esc = s => s.replace(/[&<>]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;'}[c]));
const html = `<!doctype html><html><head><style>
@font-face{font-family:PF;src:url(data:font/woff2;base64,${PF})}
@font-face{font-family:DM;font-weight:500;src:url(data:font/woff2;base64,${DM})}
body{margin:0;width:1200px;height:630px;background:#fff;color:#1a1a1a;position:relative;overflow:hidden;font-family:PF,Georgia,serif}
.k{position:absolute;left:84px;top:84px;font:500 22px DM,sans-serif;letter-spacing:.16em;text-transform:uppercase;color:#E63329}
.t{position:absolute;left:84px;right:84px;bottom:150px;font-size:92px;line-height:1.02;letter-spacing:-.02em}
.r{position:absolute;left:84px;right:84px;bottom:110px;height:2px;background:#1a1a1a}
.b{position:absolute;left:84px;right:84px;bottom:52px;display:flex;justify-content:space-between;font-size:30px}
.b em{font-style:normal;color:#E63329}.b span:last-child{font:500 18px DM,sans-serif;letter-spacing:.14em;text-transform:uppercase;color:#888;align-self:center}
</style></head><body><div class="k">${esc(kicker)}</div><div class="t">${esc(title)}</div><div class="r"></div>
<div class="b"><span>Nick DiGiorgio <em>/ AI Projects Lab</em></span><span>Maker · Educator · Builder</span></div></body></html>`;
(async () => { const b = await chromium.launch(); const p = await b.newPage({viewport:{width:1200,height:630}});
  await p.setContent(html, {waitUntil:'load'}); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(150);
  await p.screenshot({path: out}); await b.close(); })();
