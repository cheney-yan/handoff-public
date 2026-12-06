// Static "ask about this node": calls an OpenAI-compatible endpoint straight from the browser.
// Config (endpoint / key / model) lives in localStorage, set via the ⚙ dialog; the dialog and the ✦ buttons only
// appear when the gate cookie is present (set by the owner's publish flow), so public readers see the static page only.
(() => {
const TOPIC = document.title, GATE = 'research_ask';
const cookie = n => document.cookie.split(';').map(s => s.trim()).find(s => s.startsWith(n + '='))?.slice(n.length + 1);
const gated = !!cookie(GATE) || location.hostname === 'localhost' || location.hostname.endsWith('.ts.net') || location.search.includes('ask=1');
if (location.search.includes('ask=1')) document.cookie = GATE + '=1; max-age=31536000; path=/; SameSite=Lax';
if (!gated) return;

const CFG_KEY = 'research_ask_cfg';
const cfg = Object.assign({ base: 'https://cliapi.yan.today/v1', key: '', model: 'fable' }, JSON.parse(localStorage.getItem(CFG_KEY) || '{}'));
const saveCfg = () => localStorage.setItem(CFG_KEY, JSON.stringify(cfg));

const css = `
.askbtn{display:inline-flex;align-items:center;gap:4px;font-size:12px;color:var(--accent);background:var(--bg);border:1px solid var(--outline);border-radius:12px;padding:2px 10px;margin-left:8px;vertical-align:middle;opacity:.85;transition:.2s}
.askbtn:hover{background:var(--active);opacity:1;border-color:transparent}.askbtn .ms{font-size:16px}
.gear{width:36px;height:36px;border-radius:50%;display:inline-flex;align-items:center;justify-content:center;color:var(--text2);position:relative}
.gear:hover{background:var(--hover)}.gear.off::after{content:"";position:absolute;right:6px;top:6px;width:8px;height:8px;border-radius:50%;background:var(--bad)}
.drawer{position:fixed;top:0;right:0;bottom:0;width:min(520px,100vw);background:var(--bg);box-shadow:-4px 0 24px rgba(0,0,0,.18);transform:translateX(105%);transition:transform .3s cubic-bezier(.2,0,0,1);z-index:50;display:flex;flex-direction:column}
.drawer.open{transform:none}
.dscrim{position:fixed;inset:0;background:rgba(0,0,0,.25);opacity:0;pointer-events:none;transition:.25s;z-index:49}.dscrim.open{opacity:1;pointer-events:auto}
.dhead{padding:14px 16px 10px;border-bottom:1px solid var(--surface);display:flex;gap:10px;align-items:flex-start}
.dhead .ti{flex:1;min-width:0}.dhead .ti b{display:block;font-family:var(--disp);font-weight:500;font-size:16px}.dhead .ti span{font-size:12px;color:var(--text2)}
.dhead button{width:36px;height:36px;border-radius:50%;display:inline-flex;align-items:center;justify-content:center;color:var(--text2)}.dhead button:hover{background:var(--hover)}
.dbody{flex:1;overflow-y:auto;padding:12px 16px;scrollbar-width:thin}
.presets{display:flex;flex-wrap:wrap;gap:6px;margin-bottom:10px}
.presets button{border:1px solid var(--outline);border-radius:16px;padding:5px 12px;font-size:13px;display:inline-flex;gap:4px;align-items:center}.presets button:hover{background:var(--hover)}.presets .ms{font-size:16px}
.msg{margin:10px 0;animation:up .3s cubic-bezier(.2,0,0,1) both}
.msg.u{display:flex;justify-content:flex-end}.msg.u div{background:var(--surface);border-radius:18px 4px 18px 18px;padding:8px 14px;max-width:85%;font-size:14px;white-space:pre-wrap}
.msg.a{font-size:14px;line-height:1.65}.msg.a .md>:first-child{margin-top:0}.msg.a p{margin:0 0 10px}.msg.a table{font-size:13px;margin:6px 0 10px;display:block;overflow-x:auto}.msg.a th,.msg.a td{border:1px solid var(--surface);padding:5px 8px}.msg.a blockquote{margin:6px 0 10px;padding:4px 12px;border-left:3px solid var(--outline);color:var(--text2);font-size:13px}.msg.a code{font-size:12.5px}.msg.a pre{background:var(--surface);border-radius:10px;padding:10px;overflow-x:auto;font-size:12.5px}.msg.a ul,.msg.a ol{margin:0 0 10px;padding-left:20px}
.msg.a .cite{color:var(--accent);font-size:12px}
.msg.a.busy::after{content:"";display:inline-block;width:8px;height:8px;border-radius:50%;background:var(--accent);margin-left:4px;animation:blink 1s infinite}
@keyframes blink{50%{opacity:.2}}
.nexts{display:flex;flex-wrap:wrap;gap:6px;margin:4px 0 8px}.nexts button{border:1px solid var(--outline);border-radius:14px;padding:4px 10px;font-size:12.5px;color:var(--text2);text-align:left}.nexts button:hover{background:var(--hover)}
.dfoot{padding:10px 12px 12px;border-top:1px solid var(--surface)}
.dinput{display:flex;align-items:flex-end;gap:6px;background:var(--surface);border-radius:24px;padding:6px 6px 6px 16px}
.dinput textarea{flex:1;border:0;background:none;outline:0;font:inherit;font-size:14px;resize:none;max-height:120px;padding:6px 0;color:var(--text)}
.dinput button{width:36px;height:36px;border-radius:50%;display:inline-flex;align-items:center;justify-content:center;color:var(--accent)}.dinput button:hover{background:var(--hover)}.dinput button.stop .ms{font-variation-settings:"FILL" 1}
.ahint{font-size:11px;color:var(--text2);text-align:center;margin:6px 0 0}
.sel-hint{position:fixed;z-index:48;background:var(--bg);border:1px solid var(--outline);border-radius:16px;padding:4px 10px;font-size:12px;color:var(--accent);box-shadow:0 2px 8px rgba(0,0,0,.15);display:none;cursor:pointer}
dialog.cfg{border:0;border-radius:20px;padding:0;background:var(--bg);color:var(--text);width:min(440px,92vw);box-shadow:0 8px 32px rgba(0,0,0,.3)}
dialog.cfg::backdrop{background:rgba(0,0,0,.35)}
dialog.cfg form{padding:20px 22px}
dialog.cfg h3{margin:0 0 4px;font-family:var(--disp);font-weight:500;font-size:20px}
dialog.cfg p{margin:0 0 14px;font-size:13px;color:var(--text2)}
dialog.cfg label{display:block;font-size:12px;color:var(--text2);margin:10px 0 4px}
dialog.cfg input{width:100%;font:inherit;font-size:14px;padding:10px 12px;border:1px solid var(--outline);border-radius:10px;background:var(--surface);color:var(--text);outline:0}
dialog.cfg input:focus{border-color:var(--accent)}
dialog.cfg .row{display:flex;gap:8px;justify-content:flex-end;margin-top:16px;align-items:center}
dialog.cfg .row .st{margin-right:auto;font-size:12px;color:var(--text2)}
dialog.cfg .b{height:36px;padding:0 16px;border-radius:18px;font-size:14px}.b.p{background:var(--accent);color:var(--bg)}.b.s{border:1px solid var(--outline)}
@media(max-width:800px){.drawer{width:100vw;top:auto;height:88vh;border-radius:18px 18px 0 0;transform:translateY(105%)}.drawer.open{transform:none}}`;
document.head.appendChild(Object.assign(document.createElement('style'), { textContent: css }));

// ⚙ in the header
const gear = document.createElement('button'); gear.className = 'gear'; gear.title = 'AI 追问设置'; gear.innerHTML = '<span class="ms">settings</span>';
const hdr = document.querySelector('header'); (hdr.querySelector('nav') || hdr).after(gear);
const dlg = document.createElement('dialog'); dlg.className = 'cfg';
dlg.innerHTML = `<form method="dialog"><h3>AI 追问设置</h3><p>页面本身是静态的；追问会从你的浏览器直接调用下面这个 OpenAI 兼容接口。配置只存在本机 localStorage。</p>
<label>Endpoint（…/v1）</label><input id="cbase" autocomplete="off" spellcheck="false">
<label>API key</label><input id="ckey" type="password" autocomplete="off">
<label>Model</label><input id="cmodel" autocomplete="off" spellcheck="false">
<div class="row"><span class="st" id="cst"></span><button class="b s" id="ctest" type="button">测试</button><button class="b p" value="ok">保存</button></div></form>`;
document.body.appendChild(dlg);
const setGear = () => gear.classList.toggle('off', !cfg.key);
setGear();
gear.onclick = () => { dlg.querySelector('#cbase').value = cfg.base; dlg.querySelector('#ckey').value = cfg.key; dlg.querySelector('#cmodel').value = cfg.model; dlg.querySelector('#cst').textContent = ''; dlg.showModal(); };
dlg.addEventListener('close', () => { if (dlg.returnValue === 'ok') { cfg.base = dlg.querySelector('#cbase').value.trim().replace(/\/$/, ''); cfg.key = dlg.querySelector('#ckey').value.trim(); cfg.model = dlg.querySelector('#cmodel').value.trim() || 'fable'; saveCfg(); setGear(); } });
dlg.querySelector('#ctest').onclick = async () => { const st = dlg.querySelector('#cst'); st.textContent = '测试中…'; try { const r = await fetch(dlg.querySelector('#cbase').value.trim().replace(/\/$/, '') + '/chat/completions', { method: 'POST', headers: { Authorization: 'Bearer ' + dlg.querySelector('#ckey').value.trim(), 'Content-Type': 'application/json' }, body: JSON.stringify({ model: dlg.querySelector('#cmodel').value.trim() || 'fable', max_tokens: 5, messages: [{ role: 'user', content: 'hi' }] }) }); st.textContent = r.ok ? '✓ 连通' : '✗ HTTP ' + r.status; } catch (e) { st.textContent = '✗ ' + e.message; } };

const PRESETS = [
  { t: '深挖', i: 'zoom_in', q: '请深入展开这个节点：它具体是怎么做的？引用源码里的原文。' },
  { t: '为什么', i: 'help', q: '为什么要这样设计？作者的理由是什么，放弃了哪些替代方案？' },
  { t: '对比', i: 'compare_arrows', q: '把这个和同类做法（其他 skill 包、或仓库里的相邻 skill）做一个对比表。' },
  { t: '拿证据', i: 'gavel', q: '我不太信页面上这个说法。请只用一手资料逐条核实，哪些有原文支持、哪些是推断；如果页面写错了直接说。' }
];
const drawer = document.createElement('div'); drawer.className = 'drawer';
drawer.innerHTML = `<div class="dhead"><div class="ti"><b id="dtitle"></b><span id="dsec"></span></div><button id="dclose"><span class="ms">close</span></button></div><div class="dbody" id="dbody"></div>
<div class="dfoot"><div class="dinput"><textarea id="dtext" rows="1" placeholder="针对这个节点提问…"></textarea><button id="dsend"><span class="ms">send</span></button></div><p class="ahint">回答由模型基于仓库源码 + 研究 agent 的决策记录生成，带 [文件路径] 出处</p></div>`;
const scrim = document.createElement('div'); scrim.className = 'dscrim'; document.body.append(scrim, drawer);
const $ = s => drawer.querySelector(s);
const threads = JSON.parse(localStorage.getItem('research_threads:' + TOPIC) || '{}'); let cur = null, ctrl = null;
const persist = () => localStorage.setItem('research_threads:' + TOPIC, JSON.stringify(threads));
const mdlib = window.marked ? s => DOMPurify.sanitize(marked.parse(s)) : s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/\n/g, '<br>');
const cite = html => html.replace(/\[((?:pstack\/|git-log|decisions)[^\]]*)\]/g, '<span class="cite">[$1]</span>');

let SYSTEM = null;
function system() {
  if (SYSTEM) return SYSTEM;
  const docs = (window.CORPUS || []).map(d => `<<<FILE ${d.path}>>>\n${d.text}\n<<<END>>>`).join('\n\n');
  SYSTEM = `你是做出这张「${TOPIC}」交互式解释页的研究 agent 的延续。用户点了页面上的某个节点并提问。
规则：
- 只根据下面的一手资料和研究决策记录回答；每个结论后用方括号标出处，如 [pstack/skills/correct/SKILL.md] 或 [decisions.md]。资料里没有的明确说"资料里没有"，推断要标"推断"。
- 研究决策记录是做这页的 agent 留下的：它说明页面内容怎么选的、哪些地方拿不准、用户在意什么。用户质疑页面时，先查决策记录里是否已标注为不确定，承认错误优先于辩护。
- 用户用什么语言提问就用什么语言回答；默认简体中文。先结论后证据；对比用表格；引用原文用引用块并保持英文。
- 末尾另起一行给 2-3 个值得接着问的问题：NEXT: 问题一 | 问题二 | 问题三

=== 研究决策记录 decisions.md ===
${window.DECISIONS || '(无)'}

=== 一手资料 ===
${docs}`;
  return SYSTEM;
}

function open(node) { cur = node; threads[node.key] = threads[node.key] || { node, msgs: [] }; $('#dtitle').textContent = node.title; $('#dsec').textContent = node.section || ''; render(); drawer.classList.add('open'); scrim.classList.add('open'); setTimeout(() => $('#dtext').focus(), 300); }
function close() { drawer.classList.remove('open'); scrim.classList.remove('open'); }
function render() {
  const th = threads[cur.key], b = $('#dbody'); b.innerHTML = '';
  if (!cfg.key) { const w = document.createElement('div'); w.className = 'msg a'; w.innerHTML = `<div class="md" style="color:var(--text2)">还没配置 AI 接口。点右上角 <span class="ms" style="font-size:16px">settings</span> 填 endpoint 和 key（只存本机）。</div>`; b.appendChild(w); }
  const p = document.createElement('div'); p.className = 'presets'; p.innerHTML = PRESETS.map((x, i) => `<button data-i="${i}"><span class="ms">${x.i}</span>${x.t}</button>`).join('');
  p.onclick = e => { const btn = e.target.closest('button'); if (btn) send(PRESETS[+btn.dataset.i].q); }; b.appendChild(p);
  for (const m of th.msgs) b.appendChild(bubble(m)); b.scrollTop = b.scrollHeight;
}
function split(t) { const m = t.match(/\n\s*NEXT:\s*(.+)\s*$/); return m ? { body: t.slice(0, m.index), nexts: m[1].split('|').map(s => s.trim()).filter(Boolean).slice(0, 3) } : { body: t, nexts: [] }; }
function bubble(m) {
  const d = document.createElement('div'); d.className = 'msg ' + (m.role === 'user' ? 'u' : 'a');
  if (m.role === 'user') { d.innerHTML = '<div></div>'; d.firstChild.textContent = m.content; }
  else { const { body, nexts } = split(m.content); d.innerHTML = `<div class="md">${cite(mdlib(body))}</div>` + (nexts.length ? `<div class="nexts">${nexts.map(n => `<button>${n}</button>`).join('')}</div>` : ''); d.querySelectorAll('.nexts button').forEach(x => x.onclick = () => send(x.textContent)); }
  return d;
}
async function send(q) {
  q = (q || '').trim(); if (!q || ctrl) return; if (!cfg.key) { gear.click(); return; }
  const th = threads[cur.key]; th.msgs.push({ role: 'user', content: q }); persist(); $('#dtext').value = '';
  const b = $('#dbody'); b.appendChild(bubble(th.msgs.at(-1)));
  const a = document.createElement('div'); a.className = 'msg a busy'; a.innerHTML = '<div class="md"></div>'; b.appendChild(a); b.scrollTop = b.scrollHeight;
  $('#dsend').classList.add('stop'); $('#dsend .ms').textContent = 'stop';
  ctrl = new AbortController(); let acc = '', err = null, raf = 0;
  const paint = () => { raf = 0; a.firstChild.innerHTML = cite(mdlib(split(acc).body)); b.scrollTop = b.scrollHeight; };
  const ctx = `【页面上下文】用户当前点的节点：${th.node.title}\n节点内容：${(th.node.body || '').slice(0, 4000)}\n所属章节：${th.node.section || ''}`;
  const messages = [{ role: 'system', content: system() }, { role: 'user', content: ctx + '\n\n' + th.msgs[0].content }, ...th.msgs.slice(1).map(m => ({ role: m.role, content: m.content }))];
  try {
    const r = await fetch(cfg.base + '/chat/completions', { method: 'POST', signal: ctrl.signal, headers: { Authorization: 'Bearer ' + cfg.key, 'Content-Type': 'application/json' }, body: JSON.stringify({ model: cfg.model, stream: true, messages }) });
    if (!r.ok) throw new Error('HTTP ' + r.status + ' ' + (await r.text()).slice(0, 200));
    const rd = r.body.getReader(), dec = new TextDecoder(); let buf = '';
    for (;;) { const { value, done } = await rd.read(); if (done) break; buf += dec.decode(value, { stream: true }); let i;
      while ((i = buf.indexOf('\n')) >= 0) { const line = buf.slice(0, i).trim(); buf = buf.slice(i + 1); if (!line.startsWith('data:')) continue; const d = line.slice(5).trim(); if (d === '[DONE]') continue;
        try { const t = JSON.parse(d).choices?.[0]?.delta?.content; if (t) { acc += t; if (!raf) raf = requestAnimationFrame(paint); } } catch {} } }
  } catch (e) { if (e.name !== 'AbortError') err = e.message; }
  cancelAnimationFrame(raf);
  if (acc) { th.msgs.push({ role: 'assistant', content: acc }); persist(); }
  a.remove(); if (acc) b.appendChild(bubble(th.msgs.at(-1))); else { const e = document.createElement('div'); e.className = 'msg a'; e.innerHTML = `<div class="md" style="color:var(--bad)">${err ? '出错：' + err : '已停止'}</div>`; b.appendChild(e); }
  b.scrollTop = b.scrollHeight; ctrl = null; $('#dsend').classList.remove('stop'); $('#dsend .ms').textContent = 'send';
}
$('#dclose').onclick = close; scrim.onclick = close;
$('#dsend').onclick = () => ctrl ? ctrl.abort() : send($('#dtext').value);
$('#dtext').addEventListener('keydown', e => { if (e.key === 'Enter' && !e.shiftKey && !e.isComposing) { e.preventDefault(); send(e.target.value); } });
$('#dtext').addEventListener('input', e => { e.target.style.height = 'auto'; e.target.style.height = Math.min(e.target.scrollHeight, 120) + 'px'; });

const sectionOf = el => { let h = el; while (h && h.tagName !== 'H2') h = h.previousElementSibling || h.parentElement; return h ? h.textContent.replace('追问', '').trim() : ''; };
function attach(el, title, body, key) {
  if (el.querySelector(':scope > .askbtn, :scope > * > .askbtn')) return;
  const b = document.createElement('button'); b.className = 'askbtn'; b.innerHTML = '<span class="ms">auto_awesome</span>追问'; b.title = '针对这里追问';
  b.onclick = e => { e.stopPropagation(); open({ key: key || title, title, body: body(), section: sectionOf(el) }); };
  (el.querySelector('h3, .t, .what, b') || el).after(b);
}
function scan() {
  document.querySelectorAll('.layer').forEach(el => attach(el, el.querySelector('.t').textContent, () => el.querySelector('.d').textContent + '\n' + (document.querySelector('#layerd')?.textContent || ''), 'layer:' + el.dataset.i));
  document.querySelectorAll('.stage').forEach(el => attach(el, '步骤 · ' + el.querySelector('.what').textContent, () => el.textContent, 'step:' + el.querySelector('.what').textContent.slice(0, 30)));
  document.querySelectorAll('.cf .row').forEach(el => attach(el, '假设 · ' + el.querySelector('b').textContent, () => el.textContent));
  document.querySelectorAll('.rung').forEach(el => attach(el, 'correct 阶梯 · ' + el.querySelector('.t').textContent, () => el.textContent + '\n' + (document.querySelector('#rungd')?.textContent || '')));
  document.querySelectorAll('#matrix td.h').forEach(el => attach(el, '对比 · ' + el.textContent.trim(), () => el.parentElement.textContent, 'cmp:' + el.textContent.trim()));
  document.querySelectorAll('.mcards .card').forEach(el => attach(el, '对比 · ' + el.querySelector('h3').textContent, () => el.textContent));
  document.querySelectorAll('.tn').forEach(el => attach(el, '时间线 · ' + el.querySelector('.d').textContent + ' ' + el.querySelector('.t').textContent, () => el.textContent));
  document.querySelectorAll('.pp').forEach(el => attach(el, '原则 · ' + el.querySelector('b').textContent, () => el.textContent + '\n' + (document.querySelector('#ppd')?.textContent || '')));
  document.querySelectorAll('main > h2').forEach(el => attach(el, el.textContent.replace('追问', '').trim(), () => { let t = '', n = el.nextElementSibling; while (n && n.tagName !== 'H2') { t += n.textContent + '\n'; n = n.nextElementSibling; } return t; }, 'h2:' + el.id));
}
scan(); new MutationObserver(scan).observe(document.querySelector('main'), { childList: true, subtree: true });
const hint = document.createElement('div'); hint.className = 'sel-hint'; hint.textContent = '✦ 追问这段'; document.body.appendChild(hint);
document.addEventListener('selectionchange', () => { const s = getSelection(), t = s.toString().trim(); if (t.length < 6 || !s.anchorNode || drawer.contains(s.anchorNode)) { hint.style.display = 'none'; return; } const r = s.getRangeAt(0).getBoundingClientRect(); hint.style.display = 'block'; hint.style.left = Math.max(8, r.left) + 'px'; hint.style.top = (r.top - 34) + 'px'; hint.dataset.t = t; });
hint.onmousedown = e => { e.preventDefault(); const t = hint.dataset.t; hint.style.display = 'none'; open({ key: 'sel:' + t.slice(0, 40), title: '选中文字', body: t, section: '' }); $('#dtext').value = `关于这段话："${t.slice(0, 200)}"，`; };
})();
