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
let photo = '';

const old = window.certHTML;   /* the report form built into each page */
window.certHTML = function(){
  let h = old();
  const i = h.indexOf('<div class="photo">'), j = h.indexOf('</div>', i);
  if(i > 0) h = h.slice(0, i) + '<div class="photo">' + (photo ? `<img src="${photo}">` : person) + h.slice(j);
  const k = h.indexOf('<svg viewBox="0 0 100 100"><defs><path id="sc"'), m = h.indexOf('</svg>', k);
  if(k > 0) h = h.slice(0, k) + seal() + h.slice(m + 6);
  const many = Math.max(0, ...[...h.matchAll(/(\d+) to fix/g)].map(x => +x[1])) > 28;
  return h.replace('</style>', `${many ? 'table{font-size:8.6px}th{padding:.7mm 1.4mm}td{padding:.55mm 1.4mm}.p2{font-size:13px}' : ''}.cand{grid-template-columns:1fr 38mm}.photo{width:38mm;height:49mm;overflow:hidden;background:#eceef2}.photo svg,.photo img{width:100%;height:100%;object-fit:cover;display:block;filter:none}.stamp svg{width:29mm;height:29mm;margin-top:0}.wm{color:rgba(20,30,50,.05)}td.ua{text-decoration:none}
</style>`);
};
const print0 = window.downloadCertificate;
window.downloadCertificate = function(){
  const o = document.createElement('div'); o.id = 'certAsk';
  o.innerHTML = `<style>#certAsk{position:fixed;inset:0;background:rgba(20,26,40,.55);z-index:99999;display:flex;align-items:center;justify-content:center;font-family:Arial,sans-serif}#certAsk .bx{background:#fff;border-radius:10px;padding:26px;width:min(420px,92vw);color:#1b2233}#certAsk h3{margin:0 0 6px;font-size:20px}#certAsk p{margin:0 0 16px;font-size:14px;line-height:1.5;color:#4b556b}#certAsk .pv{width:105px;height:135px;border:1px solid #1f2a44;overflow:hidden;flex:none}#certAsk .pv img,#certAsk .pv svg{width:100%;height:100%;object-fit:cover;display:block}#certAsk .rw{display:flex;gap:18px;align-items:center}#certAsk label,#certAsk button{display:block;width:100%;font:700 15px Arial;padding:12px 16px;border-radius:7px;cursor:pointer;text-align:center;border:1px solid #1f2a44;background:#fff;color:#1f2a44;margin:0 0 10px}#certAsk .go{background:#1f2a44;color:#fff}#certAsk .x{border:0;margin:0;font-weight:400}#certAsk input{position:absolute;opacity:0;width:1px;height:1px}#certAsk label:focus-within,#certAsk button:focus-visible{outline:3px solid #7a9be0}</style><div class="bx" role="dialog" aria-label="Certificate"><h3>Your certificate</h3><p>Add your photo if you want. It stays on this computer and is not saved anywhere.</p><div class="rw"><div class="pv">${photo ? `<img src="${photo}">` : person}</div><div style="flex:1"><label>Choose a photo<input type="file" accept="image/*"></label><button class="go">Download PDF</button><button class="x">Cancel</button></div></div></div>`;
  document.body.appendChild(o);
  o.querySelector('input').onchange = e => { const fl = e.target.files[0]; if(!fl) return; const im = new Image(), u = URL.createObjectURL(fl);
    im.onload = () => { const c = document.createElement('canvas'); c.width = 420; c.height = 540; const k = Math.max(420 / im.width, 540 / im.height), w = im.width * k, h = im.height * k; c.getContext('2d').drawImage(im, (420 - w) / 2, (540 - h) * .3, w, h); photo = c.toDataURL('image/jpeg', .88); URL.revokeObjectURL(u); o.querySelector('.pv').innerHTML = `<img src="${photo}">`; };
    im.onerror = () => { o.querySelector('p').textContent = 'This file could not be opened. Please choose a JPG or PNG photo.'; }; im.src = u; };
  o.querySelector('.x').onclick = () => o.remove(); o.querySelector('.go').onclick = () => { o.remove(); print0(); };
};
})();
