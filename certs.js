/* Certificates outside the test page: used by the teacher page and by My page. */
(function(){
window.BT_MOCK_PATH = { 'Full Mock Test 06.11.2026':'/mock-06-11/', 'Full Mock Test 15.12.2026':'/mock-15-12/', 'Full Mock Test 16.10.2026':'/mock-16-10/', 'Full Mock Test 22.12.2026':'/mock-22-12/', 'Full Mock Test 29.12.2026':'/mock-29-12/', 'IELTS 1 Mock Test 29.12.2026':'/ielts-1-mock/', 'IELTS 3 Mock Test 29.12.2026':'/ielts-3-mock/' };
window.btHasCert = m => !!BT_MOCK_PATH[m] && !m.includes('06.11.2026');   /* the oldest mock has no certificate */
const RP = window.btCertCache = { fr: {}, key: {} };
/* certificates: made by the mock's own page (loaded hidden), so they are the same as the students' */
function mockFrame(mock){
  return RP.fr[mock] = RP.fr[mock] || new Promise((ok, no) => { const f = document.createElement('iframe'); f.style.cssText = 'position:fixed;left:-3000px;top:0;width:1200px;height:800px;border:0;visibility:hidden'; f.setAttribute('aria-hidden', 'true'); f.tabIndex = -1;
    const bad = () => { delete RP.fr[mock]; f.remove(); no(new Error('load')); }, tm = setTimeout(bad, 90000);
    f.onload = () => { clearTimeout(tm); try{ const w = f.contentWindow; if(!w.eval("typeof certHTML === 'function' && typeof S === 'object'")) return bad();
      w.eval('save = function(){}; btSend = function(){}; btFlush = function(){};'); RP.key[mock] = keysOf(w); ok(w); }catch(e){ bad(); } };
    f.onerror = bad;
    /* get the newest design first: the browser may still keep an older cert.js */
    fetch('/cert.js', { cache: 'reload' }).catch(() => {}).then(() => { f.src = BT_MOCK_PATH[mock] + '?preview=1'; document.body.appendChild(f); }); });
}
function keysOf(w){
  const K = { L: {}, R: {}, P: {} }, nice = v => String(v).split('|').join(' / ');
  try{ const t = w.eval('APPS.listening'), i = t.indexOf('const LISTENING_ANSWERS'), j = t.indexOf('// ── TRANSCRIPT DATA', i); const o = new Function(t.slice(i, j) + ';return LISTENING_ANSWERS')(); for(const q in o) K.L[q] = nice(Array.isArray(o[q]) ? o[q].join('|') : o[q]); }catch(e){}
  try{ const t = w.eval('APPS.reading'), i = t.indexOf('const SECTIONS = {'), j = t.indexOf('// ── DERIVED INDEXES', i); const o = new Function(t.slice(i, j) + ';return SECTIONS')(); for(const p in o) o[p].forEach(s => (s.items || []).forEach(x => { K.R[x.id] = nice(Array.isArray(x.answer) ? x.answer.join('|') : x.answer); K.P[x.id] = Number(p); })); }catch(e){}
  return K;
}
const qset = s => { const o = new Set(); String(s || '').split(/[,;]+/).forEach(p => { const m = /(\d+)\s*(?:[-–&]\s*(\d+))?/.exec(p); if(m) for(let q = +m[1]; q <= +(m[2] || m[1]); q++) o.add(q); }); return o; };
window.btCertDoc = async function(r, group){
  const w = await mockFrame(r.mock), K = RP.key[r.mock];
  const mk = (bad, key, part) => { const b = qset(bad); return Array.from({ length: 40 }, (_, i) => ({ q: String(i + 1), ua: '-', ca: key[i + 1] || '', got: b.has(i + 1) ? 0 : 1, of: 1, part: part(i + 1) })); };
  const when = Date.parse(r.fin) || Date.parse(String(r.updated).replace(' ', 'T')) || Date.now();
  w.__s = JSON.stringify({ name: r.name, group: String(group || '').split(',').map(x => x.trim()).filter(Boolean).join(', '), attempt: r.attempt, finishedAt: when, no: r.no || '', marks: { w: r.wb || '', s: r.sb || '', ov: r.ov || '' }, res: { listening: { correct: Number(r.l) || 0, band: Number(r.lb).toFixed(1), rows: mk(r.lw, K.L, q => Math.ceil(q / 10)) }, reading: { correct: Number(r.r) || 0, band: Number(r.rb).toFixed(1), rows: mk(r.rw, K.R, q => K.P[q] || (q < 14 ? 1 : q < 27 ? 2 : 3)) } } });
  w.btPhoto = window.btPhoto || '';
  const h = w.eval("S = Object.assign(fresh(), JSON.parse(__s)); if(S.no) S.certNo = 'BT' + (STORE_KEY.match(/\\d+$/) || ['000000'])[0] + S.no; certHTML()");
  return h.replace(/<th>Your answer<\/th>/g, '').replace(/<td class="ua">[\s\S]*?<\/td>/g, '').replace('your mistakes and the correct answers', 'questions to fix and the correct answers');
};

/* phones print a hidden frame badly, so there the certificate opens in its own tab with a button */
window.btCertOpen = async function(r, group, say){
  const phone = window.matchMedia && matchMedia('(pointer: coarse)').matches, title = (r.name + ' - ' + r.mock + ' - certificate').replace(/[^\p{L}\p{N} ._-]+/gu, ''), tab = phone ? window.open('', '_blank') : null;
  if(tab) tab.document.write('<title>Certificate</title><p style="font:18px Arial;padding:24px">Preparing your certificate…</p>');
  say('Preparing the certificate…');
  try{ let h = await btCertDoc(r, group);
    if(tab){ h = h.replace('<head>', '<head><meta name="viewport" content="width=820">').replace(/<title>[\s\S]*?<\/title>/, () => '<title>' + title + '</title>').replace('</head>', '<style>#sv{position:sticky;top:0;z-index:9;background:#111;padding:14px;text-align:center}#sv button{font:700 24px Arial;padding:14px 26px;border:0;border-radius:9px;background:#fff;color:#111}@media print{#sv{display:none}}</style></head>').replace(/<body[^>]*>/, x => x + '<div id="sv"><button onclick="print()">Save as PDF</button></div>');
      tab.document.open(); tab.document.write(h); tab.document.close(); return say('The certificate opened in a new tab. Press “Save as PDF” there.'); }
    const old = document.getElementById('repFrame'); if(old) old.remove();
    const f = document.createElement('iframe'); f.id = 'repFrame'; f.style.cssText = 'position:fixed;right:0;bottom:0;width:0;height:0;border:0;visibility:hidden'; document.body.appendChild(f);
    const d = f.contentDocument; d.open(); d.write(h); d.close(); const was = document.title; document.title = title;
    setTimeout(() => { f.contentWindow.focus(); f.contentWindow.print(); setTimeout(() => { document.title = was; }, 1500); }, 500); say('Choose “Save as PDF” in the print window.');
  }catch(e){ if(tab) tab.close(); say('The certificate could not be made. Check the internet and try again.'); }
};
})();
