// usage: node og.js "<kicker>" "<title>" <out.png>
// Needs: FONTS_DIR pointing at a node_modules/@fontsource parent, e.g. `npm i @fontsource/instrument-serif@5.1.0 @fontsource/jetbrains-mono@5.1.1` in a scratch folder, then FONTS_DIR=<that folder>/node_modules
// Run with: NODE_PATH="$(npm root -g)" FONTS_DIR=... node _tools/og.js "<Tag>" "<Title>" <slug>/og.png
const { chromium } = require('playwright');
const [kicker, title, out] = process.argv.slice(2);
const fs=require('fs');const F1=fs.readFileSync(process.env.FONTS_DIR+'/@fontsource/instrument-serif/files/instrument-serif-latin-400-normal.woff2').toString('base64');const F2=fs.readFileSync(process.env.FONTS_DIR+'/@fontsource/jetbrains-mono/files/jetbrains-mono-latin-600-normal.woff2').toString('base64');
const esc = s => s.replace(/[&<>]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;'}[c]));
const html = `<!doctype html><html><head>
<style>@font-face{font-family:'Instrument Serif';src:url(data:font/woff2;base64,${F1})}@font-face{font-family:'JetBrains Mono';font-weight:600;src:url(data:font/woff2;base64,${F2})}</style>
<style>body{margin:0;width:1200px;height:630px;background:#f4f1e8;
background-image:linear-gradient(rgba(40,90,150,.09) 1px,transparent 1px),linear-gradient(90deg,rgba(40,90,150,.09) 1px,transparent 1px);background-size:30px 30px;
font-family:'Instrument Serif',Georgia,serif;color:#1c2430;position:relative;overflow:hidden}
.k{position:absolute;left:80px;top:80px;font:600 22px 'JetBrains Mono',monospace;letter-spacing:.18em;text-transform:uppercase;color:#1f7a6a}
.t{position:absolute;left:80px;right:80px;bottom:130px;font-size:96px;line-height:.98}
.b{position:absolute;left:80px;right:80px;bottom:0;height:80px;background:#14181f;color:#f2c94c;display:flex;align-items:center;justify-content:space-between;padding:0 28px;font:600 20px 'JetBrains Mono',monospace;letter-spacing:.14em;text-transform:uppercase}
.sq{position:absolute;right:80px;top:72px;width:44px;height:44px;background:#1f7a6a;border-radius:4px}</style></head>
<body><div class="k">${esc(kicker)}</div><div class="sq"></div><div class="t">${esc(title)}</div>
<div class="b"><span>Nick DiGiorgio / Published</span><span>Maker · Educator</span></div></body></html>`;
(async () => { const b = await chromium.launch(); const p = await b.newPage({viewport:{width:1200,height:630}});
  await p.setContent(html, {waitUntil:'networkidle'}).catch(()=>{}); await p.evaluate(()=>document.fonts.ready); await p.waitForTimeout(200);
  await p.screenshot({path: out}); await b.close(); })();
