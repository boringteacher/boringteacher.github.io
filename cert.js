/* Boring Teacher mock report form. One file for all mocks: it replaces the older certificate built into each page. */
(function(){
/* fine line pattern (own design), like the background of printed certificates */
function rosette(cx, cy, r, a, k, col, w){
  let p = ''; for(let i = 0; i <= 720; i++){ const t = i / 720 * Math.PI * 2, q = r + a * Math.sin(k * t); p += (i ? 'L' : 'M') + (cx + q * Math.cos(t)).toFixed(2) + ' ' + (cy + q * Math.sin(t)).toFixed(2); }
  return `<path d="${p}Z" fill="none" stroke="${col}" stroke-width="${w}"/>`;
}
const seal = () => { let s = ''; for(let i = 0; i < 7; i++) s += rosette(50, 50, 30 + i * 1.6, 5 - i * .4, 12, '#1a3d8f', .35); 
  return `<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="48" fill="#fff" stroke="#1a3d8f" stroke-width="1.4"/><circle cx="50" cy="50" r="45.6" fill="none" stroke="#1a3d8f" stroke-width=".5"/>${s}<circle cx="50" cy="50" r="24" fill="#fff" stroke="#1a3d8f" stroke-width=".8"/><defs><path id="sq" d="M50 50m-39 0a39 39 0 1 1 78 0a39 39 0 1 1-78 0"/></defs><circle cx="50" cy="50" r="39.5" fill="none" stroke="#fff" stroke-width="8.4"/><text font-family="Arial" font-weight="700" font-size="6.6" fill="#1a3d8f"><textPath href="#sq" textLength="238">BORING TEACHER · MOCK TEST · NAMANGAN · </textPath></text><text x="50" y="55" text-anchor="middle" font-family="Georgia,serif" font-weight="700" font-size="17" fill="#1a3d8f">BT</text></svg>`; };
const person = '<svg viewBox="0 0 35 45" class="noph"><rect width="35" height="45" fill="#eceef2"/><circle cx="17.5" cy="17" r="7.2" fill="#b9bfca"/><path d="M3.5 45c0-10.500 6-16.500 14-16.500s14 6 14 16.500Z" fill="#b9bfca"/></svg>';
window.btPhoto = window.btPhoto || '';

const old = window.certHTML;   /* the report built into each mock: its second page and comment are used here */
const E = v => String(v == null ? '' : v).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const CSS = `
.n1{position:relative;font-family:"Open Sans","Segoe UI",Arial,Helvetica,sans-serif;color:#111;font-size:10.5px}
.n1 *{box-sizing:border-box}.n1 .top{display:flex;justify-content:space-between;align-items:flex-start}
.n1 .lg{font:900 37px/.86 Arial,Helvetica,sans-serif;letter-spacing:-1.8px}.n1 .lg i{font-style:normal;color:#e31837}
.n1 .rt{text-align:right;font:800 15px/1.1 Arial,Helvetica,sans-serif;color:#111}.n1 .rt small{display:block;font:600 8.5px/1.4 Arial,Helvetica,sans-serif;margin-top:1mm}
.n1 .t{display:grid;grid-template-columns:55mm 1fr;align-items:center;margin-top:5mm}.n1 .t b{font-size:16px}
.n1 .bx{border:.3mm solid #222;padding:1.75mm 2.4mm;min-height:7.6mm;font-weight:500;background:#fff;white-space:nowrap;overflow:hidden}.n1 .bx.g{background:#e4e4e4;border-color:#8a8a8a}.n1 .bx.c{text-align:center;font-weight:600}
.n1 .note{font-weight:700;font-size:9px;margin-top:2mm}.n1 .note span{font-weight:500}
.n1 .ln{border-top:.25mm solid #8a8a8a;margin:4.5mm 0 4mm}
.n1 .r3{display:grid;grid-template-columns:auto 25mm auto 30mm auto 28mm;gap:3mm;align-items:center;justify-content:space-between}
.n1 h3{font:700 13px "Open Sans","Segoe UI",Arial,sans-serif;margin:0 0 3mm}
.n1 .cd{display:grid;grid-template-columns:1fr 36mm;gap:9mm;align-items:start}.n1 .ph{width:36mm;height:45mm;overflow:hidden;background:#eceef2}.n1 .ph svg,.n1 .ph img{width:100%;height:100%;object-fit:cover;display:block}
.n1 .f{display:grid;grid-template-columns:32mm 1fr;align-items:center;margin-bottom:3.4mm}.n1 .f.s{grid-template-columns:32mm 72mm}
.n1 .rs{display:grid;grid-template-columns:repeat(6,1fr);gap:2mm}.n1 .rs>div{display:grid;grid-template-columns:auto 13.500mm;gap:1.6mm;align-items:start;justify-content:start}.n1 .rs b{font-size:9.8px;line-height:1.2}
.n1 .sc{border:.3mm solid #8a8a8a;background:#e4e4e4;height:12mm;display:flex;align-items:center;justify-content:center;font-size:14.5px;font-weight:600}.n1 .rs small{grid-column:2;text-align:center;font-size:8px;color:#444;margin-top:-.8mm;white-space:nowrap}
.n1 .cm{display:grid;grid-template-columns:1fr 38mm 38mm;gap:4mm;margin-top:6mm}.n1 .cm>div>b{display:block;font-size:10px;margin-bottom:1.5mm}.n1 .cb{border:.3mm solid #222;height:41mm;padding:2.500mm;line-height:1.5;font-size:10px}
.n1 .cb.m{display:flex;align-items:center;justify-content:center;padding:1mm}.n1 .cb svg{width:34mm;height:34mm}.n1 .sg{font:italic 21px "Segoe Script","Brush Script MT","Snell Roundhand",cursive;color:#1a3478;white-space:nowrap}.n1 .sg small{display:block;font:500 8.5px "Open Sans","Segoe UI",Arial,sans-serif;color:#444;text-align:center;margin-top:3mm}
.n1 .is{display:grid;grid-template-columns:auto 34mm auto 52mm;gap:4mm;align-items:center;justify-content:end;margin-top:8mm}
.n1 .wk{position:absolute;left:0;right:0;top:92mm;text-align:center;font:900 205px/1 Arial,Helvetica,sans-serif;letter-spacing:6px;color:rgba(227,24,55,.13);transform:rotate(38deg);pointer-events:none;z-index:2}
.n1 .ft{position:absolute;left:15mm;right:15mm;bottom:9mm;text-align:center;font-size:8.6px;color:#222;line-height:1.5}.n1 .ft .w{font:900 20px/.88 Arial,Helvetica,sans-serif;letter-spacing:-.8px;display:flex;gap:7mm;justify-content:center;align-items:center;margin-bottom:3.5mm}.n1 .ft .w i{font-style:normal;color:#e31837}.n1 .ft .w span{font:600 10.5px "Open Sans","Segoe UI",Arial,sans-serif;letter-spacing:0;text-align:left;line-height:1.4}.n1 .ft p{border-top:.25mm solid #8a8a8a;margin:2mm 0 0;padding-top:2mm}
.many table{font-size:8.6px}.many th{padding:.7mm 1.4mm}.many td{padding:.55mm 1.4mm}td.ua{text-decoration:none!important}
`;
if(old) window.certHTML = function(){
  let h = old();
  const p1 = h.indexOf('<div class="page">'), p2 = h.indexOf('<div class="page">', p1 + 10); if(p1 < 0 || p2 < 0) return h;
  const L = S.res.listening || {correct:0, band:'0.0'}, R = S.res.reading || {correct:0, band:'0.0'}, X = S.marks || {};
  const no = S.certNo || (h.match(/BT\d{12}/) || ['BT'])[0], ov = X.ov || overallLR() || '0.0', nb = Number(ov);
  const lvl = nb >= 8.5 ? 'C2' : nb >= 7 ? 'C1' : nb >= 5.5 ? 'B2' : nb >= 4 ? 'B1' : nb > 0 ? 'A2' : '–';
  const nm = String(S.name || 'Candidate').trim().split(/\s+/), fam = nm.length > 1 ? nm[nm.length - 1] : nm[0], fst = nm.length > 1 ? nm.slice(0, -1).join(' ') : '';
  const fd = t => { const d = new Date(t), z = n => String(n).padStart(2, '0'); return z(d.getDate()) + '/' + z(d.getMonth() + 1) + '/' + d.getFullYear(); };
  const com = (h.match(/<b>Teacher Comments<\/b>([\s\S]*?)<\/div>/) || ['', ''])[1], bx = (v, c) => `<div class="bx ${c || ''}">${v}</div>`;
  const sc = (k, v, s) => `<div><b>${k}</b><div class="sc">${v}</div><small>${s}</small></div>`, f1 = v => Number(v).toFixed(1);
  const page = `<div class="page n1"><div class="wk">MOCK</div>
<div class="top"><div class="lg">Boring<br><i>Teacher</i></div><div class="rt">MOCK TEST<small>Practice result only<br>boringteacher.uz</small></div></div>
<div class="t"><b>Test Report Form</b>${bx('MOCK TEST · ACADEMIC', 'c')}</div><div class="note">NOTE <span>&nbsp;This is a practice test. It is not an official score.</span></div><div class="ln"></div>
<div class="r3"><span>Group</span>${bx(E(S.group || '–'))}<span>Test Date</span>${bx(fd(S.finishedAt || Date.now()))}<span>Candidate Number</span>${bx(E(no.slice(-6)))}</div><div class="ln"></div>
<h3>Candidate Details</h3><div class="cd"><div><div class="f">Family Name${bx(E(fam).toUpperCase(), 'g')}</div><div class="f">First Name(s)${bx(E(fst).toUpperCase(), 'g')}</div><div class="f s">Candidate ID${bx(E(no), 'g')}</div></div><div class="ph">${window.btPhoto ? `<img src="${window.btPhoto}">` : person}</div></div>
<div class="ln" style="margin-top:0"></div><div class="f">Mock Test${bx(E(MOCK_TITLE))}</div><div class="f">Learning Centre${bx('ZIYOKOR LEARNING CENTRE, NAMANGAN')}</div><div class="f">Teacher${bx('FARXODJON FAXRIDDINOV')}</div><div class="ln"></div>
<h3>Test Results</h3><div class="rs">${sc('Listening', f1(L.band), L.correct + '/40')}${sc('Reading', f1(R.band), R.correct + '/40')}${sc('Writing', X.w ? f1(X.w) : '–', X.w ? '' : 'not taken')}${sc('Speaking', X.s ? f1(X.s) : '–', X.s ? '' : 'not taken')}${sc('Overall<br>Band<br>Score', f1(ov), X.ov ? '' : 'L + R')}${sc('CEFR<br>Level', lvl, 'approx.')}</div>
<div class="cm"><div><b>Teacher’s Comments</b><div class="cb">${com}</div></div><div><b>Centre Stamp</b><div class="cb m">${seal()}</div></div><div><b>Teacher’s Signature</b><div class="cb m"><div class="sg">F. Faxriddinov<small>IELTS teacher</small></div></div></div></div>
<div class="is"><span>Issue Date</span>${bx(fd(Date.now()))}<span>Mock Report<br>Form Number</span>${bx(E(no), 'g')}</div>
<div class="ft"><div class="w"><div>Boring<br><i>Teacher</i></div><span>Mock tests for IELTS students<br>t.me/boring_teacher · boringteacher.uz</span></div>This report was made by Boring Teacher at Ziyokor Learning Centre.<p>This is not an official IELTS Test Report Form and cannot be used as one.</p></div></div>
`;
  if(S.certNo) h = h.replace(/BT\d{12}/g, S.certNo);
  let second = h.slice(h.indexOf('<div class="page">', p1 + 10));
  if(Math.max(0, ...[...h.matchAll(/(\d+) to fix/g)].map(x => +x[1])) > 28) second = second.replace('<div class="page">', '<div class="page many">');
  return h.slice(0, p1).replace('</style>', CSS + '</style>') + page + second;
};
window.btCertNo = (key, id) => { let n = 7; for(const c of String(id)) n = (n * 31 + c.charCodeAt(0)) >>> 0; return 'BT' + key + String(n % 1000000).padStart(6, '0'); };
const print0 = window.downloadCertificate;
if(print0) window.downloadCertificate = () => window.btCertAsk(print0);
window.btCertAsk = function(go){
  const o = document.createElement('div'); o.id = 'certAsk';
  o.innerHTML = `<style>#certAsk{position:fixed;inset:0;background:rgba(20,26,40,.55);z-index:99999;display:flex;align-items:center;justify-content:center;font-family:Arial,sans-serif}#certAsk .bx{background:#fff;border-radius:10px;padding:26px;width:min(420px,92vw);color:#1b2233}#certAsk h3{margin:0 0 6px;font-size:20px}#certAsk p{margin:0 0 16px;font-size:14px;line-height:1.5;color:#4b556b}#certAsk .pv{width:105px;height:135px;border:1px solid #1f2a44;overflow:hidden;flex:none}#certAsk .pv img,#certAsk .pv svg{width:100%;height:100%;object-fit:cover;display:block}#certAsk .rw{display:flex;gap:18px;align-items:center}#certAsk label,#certAsk button{display:block;width:100%;font:700 15px Arial;padding:12px 16px;border-radius:7px;cursor:pointer;text-align:center;border:1px solid #1f2a44;background:#fff;color:#1f2a44;margin:0 0 10px}#certAsk .go{background:#1f2a44;color:#fff}#certAsk .x{border:0;margin:0;font-weight:400}#certAsk input{position:absolute;opacity:0;width:1px;height:1px}#certAsk label:focus-within,#certAsk button:focus-visible{outline:3px solid #7a9be0}</style><div class="bx" role="dialog" aria-label="Certificate"><h3>Your certificate</h3><p>Add your photo if you want. It stays on this computer and is not saved anywhere.</p><div class="rw"><div class="pv">${window.btPhoto ? `<img src="${window.btPhoto}">` : person}</div><div style="flex:1"><label>Choose a photo<input type="file" accept="image/*"></label><button class="go">Download PDF</button><button class="x">Cancel</button></div></div></div>`;
  document.body.appendChild(o);
  o.querySelector('input').onchange = e => { const fl = e.target.files[0]; if(!fl) return; const im = new Image(), u = URL.createObjectURL(fl);
    im.onload = () => { const c = document.createElement('canvas'); c.width = 420; c.height = 540; const k = Math.max(420 / im.width, 540 / im.height), w = im.width * k, h = im.height * k; c.getContext('2d').drawImage(im, (420 - w) / 2, (540 - h) * .3, w, h); window.btPhoto = c.toDataURL('image/jpeg', .88); URL.revokeObjectURL(u); o.querySelector('.pv').innerHTML = `<img src="${window.btPhoto}">`; };
    im.onerror = () => { o.querySelector('p').textContent = 'This file could not be opened. Please choose a JPG or PNG photo.'; }; im.src = u; };
  o.querySelector('.x').onclick = () => o.remove(); o.querySelector('.go').onclick = () => { o.remove(); go(); };
};
})();
