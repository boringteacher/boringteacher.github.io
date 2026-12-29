/* Teacher page: ranking of one mock (PDF or picture) and students' certificates. */
const finished = r => r.lb !== '' && r.rb !== '';
window.certBtn = r => finished(r) && btHasCert(r.mock) ? `<button class="btn light" style="white-space:nowrap" onclick="event.stopPropagation();certOne(${Number(r.row)})">Certificate</button>` : '';
const say = t => { const m = $('repMsg'); if(m) m.textContent = t; else toast(t); };

/* one row per student: the best finished attempt, in the same order as the site's leaderboard */
function rankRows(){
  const sel = document.querySelectorAll('#view select'), mock = sel[0].value, group = sel[1].value, best = {};
  D.results.filter(r => r.mock === mock && finished(r) && D.byName[r.name] && (!group || share(D.byName[r.name].group, group))).forEach(r => {
    const v = Math.round(Number(r.lb) + Number(r.rb)) / 2, t = (Number(r.l) || 0) + (Number(r.r) || 0), b = best[r.name];
    if(!b || v > b.v || (v === b.v && t > b.t)) best[r.name] = { r, v, t };
  });
  const list = Object.values(best).sort((a, b) => b.v - a.v || b.t - a.t || a.r.name.localeCompare(b.r.name)); let prev = '', place = 0;
  list.forEach((x, i) => { const k = x.v + '|' + x.t, s = D.byName[x.r.name], w = x.r.name.split(/\s+/); if(k !== prev){ place = i + 1; prev = k; }
    x.place = place; x.group = gl(s.group).join(', '); x.name = s.priv ? 'Mysterious student' : STATE.shortN && w.length > 1 ? w[0] + ' ' + w[w.length - 1][0] + '.' : x.r.name; if(s.priv) x.group = ''; });
  const L = list.map(x => Number(x.r.lb)), R = list.map(x => Number(x.r.rb)), av = a => (a.reduce((p, c) => p + c, 0) / a.length).toFixed(1);
  return { mock, group, list, avg: list.length ? { l: av(L), r: av(R), o: av(list.map(x => x.v)) } : null };
}
const today_ = () => { const d = new Date(); return String(d.getDate()).padStart(2, '0') + '.' + String(d.getMonth() + 1).padStart(2, '0') + '.' + d.getFullYear(); };
const fname = s => s.replace(/[^\p{L}\p{N} ._-]+/gu, '').replace(/\s+/g, ' ').trim();

function printDoc(html, title){
  const old = document.getElementById('repFrame'); if(old) old.remove();
  const f = document.createElement('iframe'); f.id = 'repFrame'; f.style.cssText = 'position:fixed;right:0;bottom:0;width:0;height:0;border:0;visibility:hidden'; document.body.appendChild(f);
  const d = f.contentDocument; d.open(); d.write(html); d.close(); const was = document.title; document.title = title;
  setTimeout(() => { f.contentWindow.focus(); f.contentWindow.print(); setTimeout(() => { document.title = was; }, 1500); }, 500);
}
function rankPDF(){
  const K = rankRows(); if(!K.list.length) return say('Nobody has finished this mock yet.');
  const head = '<tr><th class="n">Place</th><th>Student</th><th>Group</th><th class="n">Listening</th><th class="n">Reading</th><th class="n">Overall</th></tr>';
  printDoc(`<!DOCTYPE html><html><head><meta charset="utf-8"><title>${esc(K.mock)} ranking</title><style>@page{size:A4;margin:15mm 16mm}*{box-sizing:border-box;-webkit-print-color-adjust:exact;print-color-adjust:exact}body{margin:0;font:13px/1.35 Arial,Helvetica,sans-serif;color:#111}
.hd{display:flex;justify-content:space-between;align-items:flex-start;border-bottom:.5mm solid #111;padding-bottom:4mm;margin-bottom:6mm}.lg{font-weight:800;font-size:22px;line-height:.95;letter-spacing:-.5px}.lg span{color:#e31837}h1{font-size:20px;margin:0 0 1mm;text-align:right}.s{color:#555;text-align:right}
table{width:100%;border-collapse:collapse}th{font-size:11.500px;text-align:left;color:#555;border-bottom:.3mm solid #111;padding:1.6mm 2mm}td{padding:2mm;border-bottom:.15mm solid #c9ccd3}tr{break-inside:avoid}.n{text-align:center}td.p{font-weight:800;font-size:15px}td.o{font-weight:800;font-size:16px}td small{color:#666;font-size:10.500px;margin-left:1mm}tr.t td{background:#fdf1f3}.av td{font-weight:700;border-bottom:0;border-top:.3mm solid #111}.f{margin-top:6mm;color:#666;font-size:11px}</style></head><body>
<div class="hd"><div class="lg">Boring<br><span>Teacher</span></div><div><h1>Mock test ranking</h1><div class="s">${esc(K.mock)}${K.group ? ' · ' + esc(K.group) : ''}<br>${K.list.length} students</div></div></div>
<table><thead>${head}</thead><tbody>${K.list.map(x => `<tr class="${x.place <= 3 ? 't' : ''}"><td class="n p">${x.place}</td><td><b>${esc(x.name)}</b></td><td>${esc(x.group)}</td><td class="n">${esc(Number(x.r.lb).toFixed(1))}<small>${esc(x.r.l)}/40</small></td><td class="n">${esc(Number(x.r.rb).toFixed(1))}<small>${esc(x.r.r)}/40</small></td><td class="n o">${x.v.toFixed(1)}</td></tr>`).join('')}
<tr class="av"><td></td><td>Average</td><td></td><td class="n">${K.avg.l}</td><td class="n">${K.avg.r}</td><td class="n">${K.avg.o}</td></tr></tbody></table><p class="f">Overall = Listening and Reading together. boringteacher.uz · ${today_()}</p></body></html>`, fname(K.mock + (K.group && !K.mock.includes(K.group) ? ' ' + K.group : '') + ' ranking'));
}
function rankPNG(){
  const K = rankRows(); if(!K.list.length) return say('Nobody has finished this mock yet.');
  const W = 1080, rh = 74, top = 250, H = top + K.list.length * rh + 90, c = document.createElement('canvas'); c.width = W; c.height = H; const x = c.getContext('2d');
  const T = (s, px, py, font, col, al) => { x.font = font + ' Arial, Helvetica, sans-serif'; x.fillStyle = col || '#111'; x.textAlign = al || 'left'; x.fillText(s, px, py); };
  const fit = (s, w) => { if(x.measureText(s).width <= w) return s; while(s && x.measureText(s + '…').width > w) s = s.slice(0, -1); return s + '…'; };
  x.fillStyle = '#fff'; x.fillRect(0, 0, W, H); T('Boring', 50, 82, '800 46px'); T('Teacher', 50, 124, '800 46px', '#e31837'); T('Mock test ranking', W - 50, 80, '800 38px', '#111', 'right'); T(K.mock + (K.group && !K.mock.includes(K.group) ? ' · ' + K.group : ''), W - 50, 120, '400 25px', '#555', 'right');
  x.fillStyle = '#111'; x.fillRect(50, 158, W - 100, 3); const cx = [90, 150, 690, 840, 985]; T('Student', cx[1], 220, '700 23px', '#555'); [['Listening', 2], ['Reading', 3], ['Overall', 4]].forEach(h => T(h[0], cx[h[1]], 220, '700 23px', '#555', 'center'));
  K.list.forEach((r, i) => { const y = top + i * rh, m = y + 47; if(r.place <= 3){ x.fillStyle = '#fdf1f3'; x.fillRect(50, y, W - 100, rh); } x.fillStyle = '#d5d8de'; x.fillRect(50, y + rh - 1, W - 100, 1);
    T(String(r.place), cx[0], m, '800 32px', r.place <= 3 ? '#e31837' : '#111', 'center'); x.font = '700 29px Arial, Helvetica, sans-serif'; T(fit(r.name, 440), cx[1], m, '700 29px'); T(Number(r.r.lb).toFixed(1), cx[2], m, '400 29px', '#111', 'center'); T(Number(r.r.rb).toFixed(1), cx[3], m, '400 29px', '#111', 'center'); T(r.v.toFixed(1), cx[4], m, '800 34px', '#111', 'center'); });
  T('boringteacher.uz', 50, H - 32, '400 23px', '#666'); T(K.list.length + ' students · average ' + K.avg.o, W - 50, H - 32, '400 23px', '#666', 'right');
  c.toBlob(b => { const a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = fname(K.mock + (K.group && !K.mock.includes(K.group) ? ' ' + K.group : '') + ' ranking') + '.png'; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 4000); say('The picture is in your Downloads folder.'); });
}

async function certOne(row){
  const r = D.results.find(x => Number(x.row) === row); if(!r) return;
  btCertOpen(r, (D.byName[r.name] || r).group, say);
}
async function certAll(){
  const K = rankRows(); if(!K.list.length) return say('Nobody has finished this mock yet.');
  say('Preparing ' + K.list.length + ' certificates…');
  try{ const H = []; for(const x of K.list) H.push(await btCertDoc(x.r, (D.byName[x.r.name] || x.r).group));
    const body = h => h.slice(h.indexOf('<body>') + 6, h.lastIndexOf('</body>')); 
    printDoc(H[0].replace(body(H[0]), () => H.map(body).join('')).replace('</style>', '.page{break-after:page!important}.page:last-child{break-after:auto!important}</style>'), fname(K.mock + (K.group && !K.mock.includes(K.group) ? ' ' + K.group : '') + ' certificates'));
    say(K.list.length + ' certificates are ready. Choose “Save as PDF” in the print window.'); }catch(e){ say('The certificates could not be made. Check the internet and try again.'); }
}
if(typeof D !== 'undefined' && D) render();
