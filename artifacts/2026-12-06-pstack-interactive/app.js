(() => {
const D = window.D, $ = s => document.querySelector(s);
const h = s => s;
$('#oneliner').textContent = D.oneLiner;
$('#stats').innerHTML = D.stats.map(s => `<div class="stat"><div class="n">${s.n}</div><div class="l">${s.l}</div></div>`).join('');

// layers
$('#layers').innerHTML = D.layers.map((l, i) => `<div class="layer ${i ? '' : 'on'}" data-i="${i}"><span class="n">${l.n}</span><div><div class="t">${l.t}</div><div class="d">${l.d}</div></div><span class="ms arrow">chevron_right</span></div>`).join('');
const showLayer = i => { document.querySelectorAll('.layer').forEach((e, j) => e.classList.toggle('on', j === i)); $('#layerd').innerHTML = `<h3>${D.layers[i].t}</h3><div>${D.layers[i].x}</div>`; };
$('#layers').onclick = e => { const l = e.target.closest('.layer'); if (l) showLayer(+l.dataset.i); };
showLayer(0);

// flow player
let step = 0, timer = null;
function paint() {
  const f = D.flow[step];
  $('#player').innerHTML = `<div class="track">${D.flow.map((_, i) => `<i class="${i <= step ? 'done' : ''}"></i>`).join('')}</div>
  <div class="stage"><div class="who">${f.who}</div><div class="what">${f.what}</div><div class="ev">${f.ev}${f.q ? `<div class="q">${f.q}</div>` : ''}</div></div>
  <div class="ctl"><button class="btn" id="prev"><span class="ms">arrow_back</span>上一步</button><button class="btn p" id="next">${step < D.flow.length - 1 ? '下一步 <span class="ms">arrow_forward</span>' : '从头开始 <span class="ms">replay</span>'}</button><button class="btn" id="auto"><span class="ms">${timer ? 'pause' : 'play_arrow'}</span>${timer ? '暂停' : '自动播放'}</button><span class="pos">${step + 1} / ${D.flow.length}</span></div>`;
  $('#prev').onclick = () => { step = Math.max(0, step - 1); paint(); };
  $('#next').onclick = () => { step = (step + 1) % D.flow.length; paint(); };
  $('#auto').onclick = () => { if (timer) { clearInterval(timer); timer = null; } else timer = setInterval(() => { step = (step + 1) % D.flow.length; if (!step) { clearInterval(timer); timer = null; } paint(); }, 3500); paint(); };
}
paint();
document.addEventListener('keydown', e => { if (e.target.tagName === 'INPUT') return; if (e.key === 'ArrowRight') { step = Math.min(D.flow.length - 1, step + 1); paint(); } if (e.key === 'ArrowLeft') { step = Math.max(0, step - 1); paint(); } });

// counterfactual
const on = { evidence: true, structure: true, depth: true };
function cf() {
  const off = D.cf.filter(c => !on[c.k]);
  $('#cf').innerHTML = D.cf.map(c => `<div class="row"><span class="sw ${on[c.k] ? 'on' : ''}" data-k="${c.k}"></span><div class="lbl"><b>${c.t}</b><span>${c.s}</span></div></div>`).join('') +
    `<div class="verdict ${off.length ? 'bad' : 'ok'}">${off.length ? off.map(c => `<p style="margin:4px 0"><b>关掉「${c.t}」：</b>${c.bad}</p>`).join('') : '<b>三条都开：</b>这就是 pstack 的默认形态。README 的顺序也是这样——先 go deep（证据 + 结构），再 fearless parallelism。'}</div>`;
  document.querySelectorAll('#cf .sw').forEach(s => s.onclick = () => { on[s.dataset.k] = !on[s.dataset.k]; cf(); });
}
cf();

// ladder
$('#ladder').innerHTML = D.ladder.map((r, i) => `<div class="rung ${i ? '' : 'on'}" data-i="${i}"><div class="k">${r.k}</div><div class="t">${r.t}</div></div>`).join('');
const rung = i => { document.querySelectorAll('.rung').forEach((e, j) => e.classList.toggle('on', j === i)); const r = D.ladder[i]; $('#rungd').innerHTML = `<b>${r.t}</b><div>${r.x}</div>${r.ex.length ? `<ol>${r.ex.map(x => `<li>${x}</li>`).join('')}</ol>` : ''}`; };
$('#ladder').onclick = e => { const r = e.target.closest('.rung'); if (r) rung(+r.dataset.i); };
rung(0);

// matrix
let dims = new Set(D.dims.slice(0, 4));
function matrix() {
  const ds = D.dims.filter(d => dims.has(d));
  $('#dimchips').innerHTML = D.dims.map(d => `<button class="chip ${dims.has(d) ? 'on' : ''}" data-d="${d}">${d}</button>`).join('');
  const cell = (t, d) => Array.isArray(t[d]) ? `<span class="dot ${t[d][0]}"></span>${t[d][1]}` : t[d];
  $('#matrix').innerHTML = `<tr><th></th>${ds.map(d => `<th>${d}</th>`).join('')}</tr>` + D.matrix.map(t => `<tr><td class="h">${t.n}</td>${ds.map(d => `<td>${cell(t, d)}</td>`).join('')}</tr>`).join('');
  $('#mcards').innerHTML = D.matrix.map(t => `<div class="card"><h3>${t.n}</h3><dl>${ds.map(d => `<dt>${d}</dt><dd>${cell(t, d)}</dd>`).join('')}</dl></div>`).join('');
}
$('#dimchips').onclick = e => { const b = e.target.closest('.chip'); if (!b) return; const d = b.dataset.d; if (dims.has(d) && dims.size > 1) dims.delete(d); else dims.add(d); matrix(); };
matrix();

// timeline
$('#tl').innerHTML = D.timeline.map((n, i) => `<div class="tn ${i === D.timeline.length - 1 ? 'on' : ''}" data-i="${i}"><div class="d">${n.d}</div><div class="t">${n.t}</div><div class="x">${n.x}</div></div>`).join('');
$('#tl').onclick = e => { const n = e.target.closest('.tn'); if (!n) return; n.classList.toggle('on'); };

// wizard
let a1 = null, a2 = null;
function wz() {
  const W = D.wizard;
  let html = `<p class="q">${W.q1.q}</p><div class="opts">${W.q1.opts.map(o => `<button class="chip ${a1 === o.v ? 'on' : ''}" data-q="1" data-v="${o.v}">${o.t}</button>`).join('')}</div>`;
  if (a1) html += `<p class="q" style="margin-top:16px">${W.q2.q}</p><div class="opts">${W.q2.opts.map(o => `<button class="chip ${a2 === o.v ? 'on' : ''}" data-q="2" data-v="${o.v}">${o.t}</button>`).join('')}</div>`;
  if (a1 && a2) html += `<div class="res">${W.res[a1 + '-' + a2]}</div>`;
  $('#wz').innerHTML = html;
  document.querySelectorAll('#wz .chip').forEach(b => b.onclick = () => { if (b.dataset.q === '1') { a1 = b.dataset.v; a2 = null; } else a2 = b.dataset.v; wz(); });
}
wz();

// principles
const G = { core: '核心', architecture: '架构', verification: '验证', delegation: '委派', meta: '元' };
$('#pgrid').innerHTML = D.principles.map((p, i) => `<div class="pp" data-i="${i}"><span class="g">${G[p[0]]}</span><b>${p[1]}</b></div>`).join('');
$('#pgrid').onclick = e => { const p = e.target.closest('.pp'); if (!p) return; document.querySelectorAll('.pp').forEach(x => x.classList.toggle('on', x === p)); const d = D.principles[+p.dataset.i]; $('#ppd').innerHTML = `<b>${d[1]}</b> <span style="color:var(--text2);font-size:12px">${G[d[0]]}</span><div>${d[2]}</div><div class="src" style="margin-top:6px">skills/principle-${d[1].toLowerCase().replace(/[^a-z ]/g, '').trim().replace(/ +/g, '-')}/SKILL.md</div>`; $('#ppd').scrollIntoView({ behavior: 'smooth', block: 'nearest' }); };

$('#srcs').innerHTML = D.sources.map(s => `<li><a href="${s[1]}" target="_blank" rel="noopener">${s[0]}</a></li>`).join('');
})();
