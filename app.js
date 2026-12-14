'use strict';
/* Ngữ pháp tiếng Anh — app tự học. Nội dung bài nằm ở cap-1.js … cap-4.js, so-sanh.js. */

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

const LEVELS = (window.CAP || []).slice().sort((a, b) => a.level - b.level);
const LESSONS = [];
LEVELS.forEach(L => L.lessons.forEach(l => { l.level = L.level; LESSONS.push(l); }));
const byId = id => LESSONS.find(l => l.id === id);
const hasContent = l => !!(l && l.quiz && l.quiz.length);
const levelOf = n => LEVELS.find(L => L.level === n);

const TOPICS = { d: 'Đón khách', p: 'Giới thiệu phòng', n: 'Xử lý phàn nàn', l: 'Du lịch', c: 'Decor', q: 'Quay chụp', v: 'Vợ chồng', k: 'Các con' };
const ROLES = { s: 'Chủ ngữ', v: 'Động từ', o: 'Tân ngữ / danh từ', a: 'Tính từ / bổ ngữ', t: 'Trạng ngữ (lúc nào, ở đâu, thế nào)', x: 'Từ chức năng' };
const GROUPS = {
  tu: { name: 'Từ loại', icon: '🧱', desc: 'Viên gạch: mỗi loại từ làm một việc', color: '#E07B4F' },
  cau: { name: 'Câu', icon: '🏗️', desc: 'Xây tường: ghép từ thành câu đúng thứ tự', color: '#3F8F7A' },
  thi: { name: 'Thì', icon: '⏰', desc: 'Lắp đồng hồ: đặt câu vào đúng thời gian', color: '#3B6FC9' },
  dac: { name: 'Cấu trúc đặc biệt', icon: '🛋️', desc: 'Nội thất: nói khéo, nói hay, nói như người bản xứ', color: '#8A5CD1' }
};

/* ---------- lưu trữ ---------- */
const KEY = 'ngu-phap-v1';
let DB = loadDB();
function loadDB() {
  try { const d = JSON.parse(localStorage.getItem(KEY)); if (d && d.profiles) return fixDB(d); } catch (e) { }
  return fixDB({});
}
function fixDB(d) {
  d.profiles = d.profiles || { bo: { name: 'Bố', p: {} }, me: { name: 'Mẹ', p: {} }, con: { name: 'Con', p: {} } };
  d.set = Object.assign({ rate: 0.85, voice: '' }, d.set || {});
  if (!d.profiles[d.cur]) d.cur = Object.keys(d.profiles)[0];
  return d;
}
function save() { try { localStorage.setItem(KEY, JSON.stringify(DB)); } catch (e) { toast('Không lưu được tiến độ trên máy này'); } }
function prof() { return DB.profiles[DB.cur]; }
function P() { const p = prof().p; p.done = p.done || {}; p.apply = p.apply || {}; p.badges = p.badges || {}; return p; }
const today = () => Math.floor((Date.now() - new Date().getTimezoneOffset() * 60000) / 864e5);
const GAPS = [1, 3, 7];

function markDone(id, score, total) {
  const p = P(), d = p.done[id];
  if (d) { if (score != null) { d.score = score; d.total = total; } }
  else p.done[id] = { score, total, date: today(), stage: 0, due: today() + GAPS[0] };
  save(); updBadge();
}
function dueLessons() {
  const p = P(), t = today();
  return LESSONS.filter(l => { const d = p.done[l.id]; return d && d.due != null && d.due <= t && hasContent(l); });
}
function nextLesson() {
  const p = P();
  return LESSONS.find(l => hasContent(l) && !p.done[l.id]) || LESSONS.find(l => !p.done[l.id]) || LESSONS[0];
}

/* ---------- câu tiếng Anh có tô màu + loa ---------- */
const RX = /\{([svoatx]):([^}]*)\}/g;
const plain = md => String(md).replace(RX, '$2');
function segs(md) {
  const out = []; let last = 0; md = String(md);
  md.replace(RX, (m, r, t, i) => { if (i > last) out.push(['', md.slice(last, i)]); out.push([r, t]); last = i + m.length; });
  if (last < md.length) out.push(['', md.slice(last)]);
  return out;
}
function enHTML(md) {
  let off = 0, h = '';
  for (const [r, t] of segs(md)) {
    let inner = '', pos = 0;
    t.replace(/\S+/g, (w, i) => { inner += esc(t.slice(pos, i)) + `<span class="w" data-i="${off + i}">${esc(w)}</span>`; pos = i + w.length; });
    inner += esc(t.slice(pos));
    h += r ? `<span class="r r-${r}">${inner}</span>` : inner;
    off += t.length;
  }
  return h;
}
function say(md, vi, cls = '', k = '') {
  const txt = plain(md);
  return `<div class="say ${cls}"><button class="spk" aria-label="Nghe" data-t="${esc(txt)}">🔊</button>` +
    `<div><div class="en">${enHTML(md)}${k && TOPICS[k] ? `<span class="tp">${TOPICS[k]}</span>` : ''}</div>${vi ? `<div class="vi">${esc(vi)}</div>` : ''}</div>` +
    (cls.includes('copy') ? `<button class="copy" data-t="${esc(txt)}">📋 Chép</button>` : '') + `</div>`;
}

/* ---------- đọc to ---------- */
let voices = [], lastBtn = null, slowNext = false, hlT = [], speakId = 0;
function loadVoices() { if ('speechSynthesis' in window) voices = speechSynthesis.getVoices().filter(v => /^en[-_]/i.test(v.lang)); }
if ('speechSynthesis' in window) { loadVoices(); speechSynthesis.onvoiceschanged = loadVoices; }
function pickVoice() {
  if (DB.set.voice) { const v = voices.find(v => v.name === DB.set.voice); if (v) return v; }
  const pref = ['Samantha', 'Ava', 'Zoe', 'Allison', 'Nicky', 'Google US English', 'Aria', 'Jenny', 'Zira'];
  for (const n of pref) { const v = voices.find(v => v.name.includes(n) && /en[-_]US/i.test(v.lang)); if (v) return v; }
  return voices.find(v => /en[-_]US/i.test(v.lang)) || voices[0];
}
function clearHL() { hlT.forEach(clearTimeout); hlT = []; $$('.w.hl').forEach(w => w.classList.remove('hl')); $$('.spk.on').forEach(b => b.classList.remove('on', 'slow')); }
function stopSpeak() { if ('speechSynthesis' in window) speechSynthesis.cancel(); clearHL(); }
function speak(btn) {
  if (!('speechSynthesis' in window)) { toast('Trình duyệt này không đọc được, hãy mở bằng Safari hoặc Chrome'); return; }
  const text = btn.dataset.t, box = btn.closest('.say'), ws = box ? $$('.w', box) : [];
  const slow = btn === lastBtn && slowNext;
  stopSpeak();
  const u = new SpeechSynthesisUtterance(text);
  const v = pickVoice(); if (v) { u.voice = v; u.lang = v.lang; } else u.lang = 'en-US';
  u.rate = slow ? Math.max(0.45, DB.set.rate * 0.65) : DB.set.rate;
  btn.classList.add('on'); if (slow) btn.classList.add('slow');
  let gotB = false, started = false;
  const my = ++speakId, live = () => my === speakId;
  const mark = ci => { if (!live()) return; let cur = null; for (const w of ws) { if (+w.dataset.i <= ci) cur = w; else break; } ws.forEach(w => w.classList.toggle('hl', w === cur)); };
  u.onboundary = e => { if (e.name && e.name !== 'word') return; gotB = true; mark(e.charIndex); };
  const fallback = () => {
    // máy nào không báo từng từ thì ước lượng theo thời gian
    if (started || !live()) return; started = true;
    let t = 120; const per = 330 / u.rate;
    ws.forEach(w => { const at = t; hlT.push(setTimeout(() => { if (!gotB) mark(+w.dataset.i); }, at)); t += per * (0.55 + 0.09 * w.textContent.length); });
  };
  u.onstart = fallback; hlT.push(setTimeout(fallback, 700));
  u.onend = u.onerror = () => { if (live()) clearHL(); };
  speechSynthesis.speak(u);
  slowNext = !slow; lastBtn = btn;
}

/* ---------- tiện ích giao diện ---------- */
function toast(m) { const t = $('#toast'); t.textContent = m; t.classList.add('show'); clearTimeout(toast.t); toast.t = setTimeout(() => t.classList.remove('show'), 1800); }
function celebrate(el) {
  if (navigator.vibrate) navigator.vibrate(25);
  const r = el.getBoundingClientRect(), cols = ['#C8693F', '#2E9E6A', '#2F6FDB', '#F7C65A', '#8A5CD1'];
  for (let i = 0; i < 16; i++) {
    const s = document.createElement('i'); s.className = 'cf';
    s.style.left = (r.left + r.width / 2) + 'px'; s.style.top = (r.top + 10) + 'px'; s.style.background = cols[i % 5];
    s.style.setProperty('--dx', (Math.random() * 220 - 110) + 'px'); s.style.setProperty('--dy', (-Math.random() * 140 - 20) + 'px');
    document.body.appendChild(s); setTimeout(() => s.remove(), 950);
  }
}
const card = (ic, title, body, cls = '') => `<section class="card ${cls}"><h3><span class="ci">${ic}</span>${title}</h3>${body}</section>`;
function legend() { return `<div class="legend">${Object.keys(ROLES).map(k => `<span><i style="background:var(--r-${k})"></i>${ROLES[k]}</span>`).join('')}</div>`; }
function formulaHTML(l) {
  return l.formula.map(f => `<div class="frow"><div class="fk">${esc(f.k)}</div><div class="blocks">${f.parts.map(p => `<span class="blk ${p[0]}">${esc(p[1])}</span>`).join('')}</div>${f.ex ? say(f.ex, f.vi) : ''}</div>`).join('');
}

/* trục thời gian */
function timeline(tl) {
  const C = '#C8693F', y = 46;
  let m = '';
  if (tl.type === 'habit') m = [50, 95, 140, 185, 230, 275].map(x => `<circle cx="${x}" cy="${y}" r="7" fill="${C}"/>`).join('') + `<text x="160" y="24" text-anchor="middle" font-size="12" fill="#5E534A">lặp đi lặp lại</text>`;
  if (tl.type === 'now') m = `<circle cx="160" cy="${y}" r="16" fill="${C}" opacity=".25"/><circle cx="160" cy="${y}" r="9" fill="${C}"/><text x="160" y="20" text-anchor="middle" font-size="12" fill="#5E534A">đang diễn ra</text>`;
  if (tl.type === 'past') m = `<circle cx="80" cy="${y}" r="9" fill="${C}"/><text x="80" y="24" text-anchor="middle" font-size="12" fill="#5E534A">đã xong ✓</text>`;
  if (tl.type === 'future') m = `<circle cx="245" cy="${y}" r="9" fill="none" stroke="${C}" stroke-width="3" stroke-dasharray="4 3"/><text x="245" y="24" text-anchor="middle" font-size="12" fill="#5E534A">sẽ xảy ra</text><path d="M170 ${y - 14} Q205 ${y - 30} 235 ${y - 14}" fill="none" stroke="${C}" stroke-width="2" marker-end="url(#ah)"/>`;
  if (tl.type === 'pastint') m = `<rect x="40" y="${y - 6}" width="90" height="12" rx="6" fill="${C}" opacity=".45"/><circle cx="100" cy="${y}" r="9" fill="${C}"/><text x="85" y="24" text-anchor="middle" font-size="12" fill="#5E534A">đang làm… thì ⚡</text>`;
  if (tl.type === 'pastnow') m = `<rect x="70" y="${y - 6}" width="90" height="12" rx="6" fill="${C}"/><text x="115" y="24" text-anchor="middle" font-size="12" fill="#5E534A">từ trước tới giờ</text>`;
  return `<svg class="tl" viewBox="0 0 320 90"><defs><marker id="ah" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="${C}"/></marker></defs>
  <line x1="14" y1="${y}" x2="306" y2="${y}" stroke="#CDBFB1" stroke-width="3"/>
  <polygon points="306,${y - 6} 316,${y} 306,${y + 6}" fill="#CDBFB1"/>
  <line x1="160" y1="${y - 12}" x2="160" y2="${y + 12}" stroke="#2B2420" stroke-width="2"/>
  <text x="60" y="80" text-anchor="middle" font-size="12" fill="#8A7E74">Quá khứ</text><text x="160" y="80" text-anchor="middle" font-size="12" font-weight="700" fill="#2B2420">Bây giờ</text><text x="262" y="80" text-anchor="middle" font-size="12" fill="#8A7E74">Tương lai</text>${m}</svg><div class="tlcap">${esc(tl.label || '')}</div>`;
}
function pyramid() {
  const rows = [['IN', 'tháng · năm · mùa · thành phố · bên trong', '#3B6FC9', 300], ['ON', 'ngày · thứ · bề mặt', '#2E9E6A', 220], ['AT', 'giờ · một điểm', '#C8693F', 140]];
  return `<svg class="tl" viewBox="0 0 320 150">${rows.map((r, i) => { const w = r[3], x = (320 - w) / 2, y = i * 48 + 4; return `<rect x="${x}" y="${y}" width="${w}" height="42" rx="10" fill="${r[2]}"/><text x="160" y="${y + 19}" text-anchor="middle" font-size="16" font-weight="800" fill="#fff">${r[0]}</text><text x="160" y="${y + 35}" text-anchor="middle" font-size="10.5" fill="#fff">${r[1]}</text>`; }).join('')}</svg>`;
}
function picHTML(p) {
  if (p.svg === 'pyramid') return pyramid() + (p.cap ? `<div class="tlcap">${esc(p.cap)}</div>` : '');
  return `<div class="pic"><div class="emo">${p.e}</div><div class="cap">${esc(p.cap || '')}</div></div>`;
}

/* ---------- bài luyện (dùng chung cho bài học, ôn tập, kiểm tra) ---------- */
const QTYPE = { mc: 'Chọn đáp án', fill: 'Điền từ', order: 'Sắp xếp câu', err: 'Tìm lỗi sai' };
const norm = s => String(s).toLowerCase().replace(/[’‘]/g, "'").replace(/[.,!?;:"“”]/g, '').replace(/\s+/g, ' ').trim();
function fullOf(q) {
  if (q.full) return q.full;
  if (q.t === 'order') return q.a;
  if (q.t === 'err') { const w = q.s.split(' '); w[q.w] = q.fix; return w.join(' '); }
  const ans = q.t === 'mc' ? q.opts[q.a] : q.a[0];
  return q.q.includes('___') ? q.q.replace(/___(\s*\([^)]*\))?/, ans) : ans;
}
function quizUI(box, qs, done) {
  let i = 0, score = 0;
  const qtext = q => esc(q.q).replace('___', '<span class="blank">___</span>');
  function show() {
    if (i >= qs.length) { done(score, qs.length); return; }
    const q = qs[i];
    let h = `<div class="qhead"><span>Câu ${i + 1}/${qs.length}</span><span class="qtype">${QTYPE[q.t]}</span></div>`;
    if (q.t === 'mc') h += `<div class="qq">${qtext(q)}</div><div class="opts">${q.opts.map((o, j) => `<button class="opt" data-j="${j}">${esc(o)}</button>`).join('')}</div>`;
    if (q.t === 'fill') h += `<div class="qq">${qtext(q)}</div><div class="fillrow"><input class="fin" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" placeholder="Gõ đáp án…"><button class="btn chk">Kiểm tra</button></div>`;
    if (q.t === 'order') h += `<div class="qq">Chạm vào các từ để xếp thành câu đúng:</div><div class="ansline"></div><div class="pool"></div><button class="btn chk" disabled>Kiểm tra</button>`;
    if (q.t === 'err') h += `<div class="qq">Chạm vào từ <b>SAI</b> trong câu:</div><div class="errs">${q.s.split(' ').map((w, j) => `<button class="ew" data-j="${j}">${esc(w)}</button>`).join('')}</div>`;
    h += `<div class="fb"></div>`;
    box.innerHTML = h;
    if (q.t === 'mc') $$('.opt', box).forEach(b => b.onclick = () => {
      const ok = +b.dataset.j === q.a;
      $$('.opt', box).forEach(x => { x.disabled = true; if (+x.dataset.j === q.a) x.classList.add('ok'); });
      if (!ok) b.classList.add('no');
      judge(ok);
    });
    if (q.t === 'fill') {
      const inp = $('.fin', box), go = () => {
        if (!inp.value.trim()) { inp.focus(); return; }
        const ok = q.a.some(a => norm(a) === norm(inp.value));
        inp.disabled = true; $('.chk', box).disabled = true; inp.style.borderColor = ok ? 'var(--ok)' : 'var(--no)';
        judge(ok);
      };
      $('.chk', box).onclick = go; inp.onkeydown = e => { if (e.key === 'Enter') go(); };
    }
    if (q.t === 'order') {
      const words = q.a.replace(/[.?!]$/, '').split(' ');
      let pool = shuffle(words.map((w, k) => ({ w, k })));
      if (pool.map(x => x.k).join() === words.map((w, k) => k).join() && words.length > 1) pool.push(pool.shift());
      let placed = [];
      const ans = $('.ansline', box), pl = $('.pool', box), chk = $('.chk', box);
      const draw = () => {
        ans.innerHTML = placed.map((x, n) => `<button class="chip" data-n="${n}">${esc(x.w)}</button>`).join('');
        pl.innerHTML = pool.map((x, n) => `<button class="chip" data-n="${n}">${esc(x.w)}</button>`).join('');
        chk.disabled = pool.length > 0;
        $$('.chip', ans).forEach(b => b.onclick = () => { pool.push(placed.splice(+b.dataset.n, 1)[0]); draw(); });
        $$('.chip', pl).forEach(b => b.onclick = () => { placed.push(pool.splice(+b.dataset.n, 1)[0]); draw(); });
      };
      draw();
      chk.onclick = () => {
        const got = norm(placed.map(x => x.w).join(' '));
        const ok = [q.a].concat(q.alt || []).some(a => norm(a) === got);
        $$('.chip', box).forEach(b => b.disabled = true); chk.disabled = true;
        if (ok) $$('.chip', ans).forEach(b => b.classList.add('ok'));
        judge(ok);
      };
    }
    if (q.t === 'err') $$('.ew', box).forEach(b => b.onclick = () => {
      const ok = +b.dataset.j === q.w;
      $$('.ew', box).forEach(x => x.disabled = true);
      const right = $(`.ew[data-j="${q.w}"]`, box); right.classList.add('ok'); right.innerHTML += ` <span class="fix">→ ${esc(q.fix)}</span>`;
      if (!ok) b.classList.add('no');
      judge(ok);
    });
  }
  function judge(ok) {
    const q = qs[i], fb = $('.fb', box);
    if (ok) score++;
    fb.innerHTML = `<div class="res ${ok ? 'ok' : 'no'}">${ok ? '✅ Đúng rồi!' : '❌ Chưa đúng — câu đúng là:'}</div>${say(fullOf(q), '', 'ans')}${q.why ? `<div class="why">💡 ${q.why}</div>` : ''}<button class="btn next">${i + 1 < qs.length ? 'Câu tiếp ›' : 'Xem kết quả'}</button>`;
    if (ok) celebrate(fb);
    $('.next', fb).onclick = () => { i++; show(); box.scrollIntoView({ behavior: 'smooth', block: 'start' }); };
  }
  show();
}
function resultHTML(sc, tot, extra = '') {
  const pct = Math.round(sc / tot * 100);
  const msg = pct >= 80 ? 'Xuất sắc! 🎉' : pct >= 50 ? 'Khá rồi, ôn thêm chút nữa là chắc 💪' : 'Không sao, làm lại lần nữa sẽ nhớ hơn 🌱';
  return `<div class="qdone"><div class="score">${sc}/${tot}</div><div>${msg}</div>${extra}</div>`;
}

/* ---------- các trang ---------- */
const app = $('#app');
function setTab(t) { $$('.tabs a').forEach(a => a.classList.toggle('on', a.dataset.tab === t)); }
function updBadge() { const n = dueLessons().length, b = $('#dueBadge'); b.hidden = !n; b.textContent = n; }

function route() {
  stopSpeak();
  const [a, b] = (location.hash.slice(2) || 'map').split('/');
  const tab = { lesson: 'map', overview: 'map', flash: 'review', compare: 'review', test: 'review' }[a] || a;
  setTab(['map', 'review', 'notes', 'progress'].includes(tab) ? tab : 'map');
  ({ lesson: () => renderLesson(b), review: renderReview, notes: renderNotes, progress: renderProgress, overview: renderOverview, test: () => renderTest(+b), flash: renderFlash, compare: renderCompare }[a] || renderMap)();
  updBadge();
  window.scrollTo(0, 0);
}

function renderMap() {
  const p = P(), total = LESSONS.length, doneN = LESSONS.filter(l => p.done[l.id]).length, pct = Math.round(doneN / total * 100);
  const nx = nextLesson(), cur = byId(p.last), due = dueLessons().length;
  let h = `<div class="hero"><div class="hero-top"><div><div class="hi">Xin chào, ${esc(prof().name)} 👋</div><h1>Ngữ pháp tiếng Anh</h1><div class="mut">Từ con số 0 đến nâng cao · 5 phút mỗi bài</div></div><a class="prof" href="#/progress">👤 ${esc(prof().name)}</a></div>
  <div class="bar"><i style="width:${pct}%"></i></div><div class="barlbl">Đã học ${doneN}/${total} bài · ${pct}%</div>
  <div class="where">📍 Bạn đang ở: <b>${cur ? cur.icon + ' ' + esc(cur.title) : 'Điểm xuất phát'}</b><br>➡️ Bài tiếp theo: <a href="#/lesson/${nx.id}"><b>${nx.icon} ${esc(nx.title)}</b></a></div>
  ${due ? `<a class="duebn" href="#/review">🔁 Có ${due} bài đến hạn ôn hôm nay. Ôn 2 phút ›</a>` : ''}
  <div class="row"><a class="btn" href="#/lesson/${nx.id}">▶ Học tiếp</a><a class="btn ghost" href="#/overview">🗺️ Xem toàn cảnh</a></div></div>`;
  for (const L of LEVELS) {
    const dn = L.lessons.filter(l => p.done[l.id]).length, ready = L.lessons.some(hasContent);
    h += `<div class="lvhead" style="--lv:${L.color}"><span class="num">${L.level}</span><div><b>${esc(L.name)} · ${L.code}</b><small>${dn}/${L.lessons.length} bài${p.badges[L.level] ? ' · 🏅 đã đạt' : ''}</small></div>${ready ? `<a class="lvtest" href="#/test/${L.level}">📝 Kiểm tra cấp</a>` : ''}</div>`;
    h += pathHTML(L, nx);
  }
  app.innerHTML = h;
}
function pathHTML(L, nx) {
  const p = P(), H = 150, X = [50, 76, 50, 24], top = 60;
  const pts = L.lessons.map((l, i) => [X[i % 4], top + i * H]);
  const height = top + (L.lessons.length - 1) * H + 100;
  let d = `M${pts[0][0]} ${pts[0][1]}`;
  for (let i = 1; i < pts.length; i++) { const [x0, y0] = pts[i - 1], [x1, y1] = pts[i]; d += ` C${x0} ${y0 + H / 2} ${x1} ${y1 - H / 2} ${x1} ${y1}`; }
  let h = `<div class="path" style="height:${height}px;--lv:${L.color}"><svg viewBox="0 0 100 ${height}" preserveAspectRatio="none" style="height:${height}px"><path d="${d}" fill="none" stroke="${L.color}" stroke-opacity=".35" stroke-width="10" stroke-linecap="round" stroke-dasharray="2 16" vector-effect="non-scaling-stroke"/></svg>`;
  L.lessons.forEach((l, i) => {
    const st = p.done[l.id] ? 'done' : l === nx ? 'cur' : hasContent(l) ? '' : 'soon';
    h += `<a class="node ${st}" href="#/lesson/${l.id}" style="left:${pts[i][0]}%;top:${pts[i][1]}px"><span class="dot">${l.icon}${p.done[l.id] ? '<i class="ck">✓</i>' : ''}</span><span class="nl"><b>${esc(l.title)}</b><small>${esc(l.canDo)}</small></span></a>`;
  });
  return h + `</div>`;
}

function renderOverview() {
  let h = `<a class="back" href="#/map">‹ Lộ trình</a><h1>🗺️ Toàn cảnh ngữ pháp</h1><p class="mut">Học ngữ pháp giống xây một căn homestay: có gạch, rồi xây tường, lắp đồng hồ, cuối cùng bày nội thất. Mỗi ô màu là một bài, viền màu cho biết bài thuộc cấp nào.</p>`;
  const keys = Object.keys(GROUPS);
  keys.forEach((g, i) => {
    const G = GROUPS[g], ls = LESSONS.filter(l => l.g === g);
    h += `<div class="grp" style="background:${G.color}"><h3>${G.icon} ${i + 1}. ${G.name}</h3><p>${G.desc}</p><div class="ls">${ls.map(l => `<a href="#/lesson/${l.id}" style="--c:${levelOf(l.level).color}">${l.icon} ${esc(l.title)}</a>`).join('')}</div></div>`;
    if (i < keys.length - 1) h += `<div class="arrow">⬇</div>`;
  });
  h += `<h2>Bốn cấp</h2>` + LEVELS.map(L => `<div class="card" style="border-left:6px solid ${L.color}"><b>Cấp ${L.level} · ${esc(L.name)} (${L.code})</b><div class="mut">${esc(L.desc || '')}</div></div>`).join('');
  app.innerHTML = h;
}

function renderLesson(id) {
  const l = byId(id); if (!l) { location.hash = '#/map'; return; }
  const L = levelOf(l.level), p = P(); p.last = id; save();
  const idx = LESSONS.indexOf(l), prev = LESSONS[idx - 1], next = LESSONS[idx + 1];
  let h = `<div class="lhead" style="--lv:${L.color}"><a class="back" href="#/map">‹ Lộ trình</a><br><span class="lv">Cấp ${L.level} · ${esc(L.name)}</span><h1>${l.icon} ${esc(l.title)}</h1><div class="en-t">${esc(l.en)}</div><div class="cando">🎁 Học xong bạn làm được: <b>${esc(l.canDo)}</b></div></div>`;
  h += card('🎯', 'Dùng khi nào?', `<p class="big">${l.when}</p>`);
  h += card('🧩', 'Công thức', formulaHTML(l) + legend());
  if (!hasContent(l)) {
    h += `<div class="card soon">🚧 Bài này mới có phần tóm tắt. Nội dung đầy đủ (ví dụ, luyện tập, dạy con) sẽ được soạn sau khi bạn duyệt cấp 1–2.</div>`;
  } else {
    const pics = (l.tl ? timeline(l.tl) : '') + (l.pic ? picHTML(l.pic) : '');
    if (pics) h += card('🖼️', 'Nhìn là hiểu', pics);
    h += card('💬', 'Ví dụ', l.ex.map(e => say(e.en, e.vi, '', e.k)).join(''));
    h += card('🗨️', 'Mẫu câu dùng ngay', l.use.map(e => say(e.en, e.vi, 'copy', e.k)).join(''));
    h += card('🔑', 'Dấu hiệu nhận biết', `<div class="tags">${l.keys.map(k => `<button class="tag spk" data-t="${esc(k[0])}"><b>${esc(k[0])}</b>${k[1] ? `<small>${esc(k[1])}</small>` : ''}</button>`).join('')}</div><div class="mut" style="margin-top:6px">Chạm vào thẻ để nghe.</div>`);
    h += card('⚠️', 'Lỗi người Việt hay mắc', l.mistakes.map(m => `<div class="mis"><div class="bad">❌ ${esc(m.bad)}</div>${say(m.good, '', 'good')}<div class="why">${m.why}</div></div>`).join(''));
    h += card('🧠', 'Mẹo nhớ', `<p class="tip">${l.tip}</p>` + (l.more ? `<details class="more"><summary>Xem thêm</summary><p>${l.more}</p></details>` : ''));
    h += card('✍️', 'Luyện ngay', `<div id="quiz"></div>`);
    h += card('🚀', 'Áp dụng vào việc thật', `<p class="big" style="font-size:16.5px">${esc(l.apply.task)}</p><textarea id="apl" placeholder="Viết câu của bạn ở đây… (tự lưu trên máy)">${esc(p.apply[l.id] || '')}</textarea><details class="more"><summary>Xem câu mẫu tham khảo</summary>${l.apply.sample.map(s => say(s)).join('')}</details>`);
    const K = l.kids;
    h += `<details class="card kids"><summary><span class="ci">👨‍👩‍👧‍👦</span><b>Dạy lại cho con</b><small>bấm để mở</small></summary>
      <p style="margin:12px 0 6px">${esc(K.explain)}</p>${K.ex.map(s => say(s)).join('')}
      <div class="game e">🧸 <b>Trò chơi cho bé nhỏ (3 tuổi):</b> ${esc(K.easy)}</div><div class="game h">🎲 <b>Trò chơi cho các con lớn (7–10 tuổi):</b> ${esc(K.hard)}</div></details>`;
  }
  const d = p.done[l.id];
  h += `<div class="lnav">${prev ? `<a class="btn ghost" href="#/lesson/${prev.id}">‹ Bài trước</a>` : ''}${next ? `<a class="btn" href="#/lesson/${next.id}">Bài tiếp ›</a>` : ''}</div>`;
  if (hasContent(l)) h += `<div class="row" style="justify-content:center"><button class="btn ghost small" id="mk">${d ? '✅ Đã học bài này' : 'Đánh dấu đã học (bỏ qua luyện tập)'}</button></div>`;
  app.innerHTML = h;
  if (!hasContent(l)) return;
  const qbox = $('#quiz');
  const startQuiz = () => quizUI(qbox, l.quiz, (sc, tot) => {
    markDone(l.id, sc, tot);
    qbox.innerHTML = resultHTML(sc, tot, `<p class="mut">Đã lưu bài. App sẽ nhắc bạn ôn lại sau 1, 3 và 7 ngày.</p><div class="row" style="justify-content:center"><button class="btn ghost small" id="again">↺ Làm lại</button>${next ? `<a class="btn small" href="#/lesson/${next.id}">Bài tiếp ›</a>` : ''}</div>`);
    if (sc / tot >= 0.8) celebrate(qbox);
    $('#again').onclick = startQuiz; $('#mk').textContent = '✅ Đã học bài này';
  });
  startQuiz();
  const ta = $('#apl'); ta.oninput = () => { P().apply[l.id] = ta.value; save(); };
  $('#mk').onclick = () => { if (!P().done[l.id]) { markDone(l.id, null, null); $('#mk').textContent = '✅ Đã học bài này'; toast('Đã đánh dấu đã học'); } };
}

function pickQs(lessons, n) {
  const all = []; lessons.forEach(l => l.quiz.forEach(q => all.push(Object.assign({ from: l.id }, q))));
  return shuffle(all).slice(0, n);
}
function renderReview() {
  const p = P(), due = dueLessons(), learned = LESSONS.filter(l => p.done[l.id] && hasContent(l));
  let h = `<h1>🔁 Ôn tập</h1><p class="mut">Ôn đúng lúc sắp quên: sau 1 ngày, 3 ngày và 7 ngày. Mỗi lần chỉ 5 câu.</p>`;
  h += `<div class="card"><h3><span class="ci">📅</span>Hôm nay</h3>`;
  if (due.length) h += `<p>Có <b>${due.length} bài</b> đến hạn ôn: ${due.map(l => l.icon + ' ' + esc(l.title)).join(', ')}</p><button class="btn" id="go">Bắt đầu ôn (5 câu)</button>`;
  else if (learned.length) h += `<p>Không có bài nào đến hạn. Bạn vẫn có thể ôn tự do.</p><button class="btn ghost" id="go">Ôn tự do 5 câu</button>`;
  else h += `<p>Bạn chưa học bài nào. Học xong một bài, app sẽ tự hẹn lịch ôn.</p><a class="btn" href="#/map">Đi tới lộ trình</a>`;
  h += `<div id="rq"></div></div>`;
  h += `<div class="menu"><a class="card" href="#/flash"><span class="mi">🃏</span><span><b>Flashcard lật thẻ</b><span class="mut">Mặt trước tên bài, mặt sau công thức và ví dụ</span></span></a>
  <a class="card" href="#/compare"><span class="mi">⚖️</span><span><b>Bảng so sánh dễ nhầm</b><span class="mut">Hiện tại đơn và tiếp diễn, will và going to…</span></span></a></div>`;
  h += `<h2>📝 Kiểm tra cuối cấp</h2>` + LEVELS.filter(L => L.lessons.some(hasContent)).map(L => `<a class="card" href="#/test/${L.level}" style="display:flex;gap:12px;align-items:center;text-decoration:none;color:inherit;border-left:6px solid ${L.color}"><span style="font-size:30px">${p.badges[L.level] ? '🏅' : '📝'}</span><span><b>Cấp ${L.level} · ${esc(L.name)}</b><br><span class="mut">15 câu · đạt từ 80% nhận huy hiệu${p.badges[L.level] ? ' · đã đạt' : ''}</span></span></a>`).join('');
  app.innerHTML = h;
  const go = $('#go'); if (!go) return;
  go.onclick = () => {
    const src = due.length ? due : learned;
    go.remove();
    quizUI($('#rq'), pickQs(src, 5), (sc, tot) => {
      if (due.length) { const t = today(); due.forEach(l => { const d = P().done[l.id]; d.stage = (d.stage || 0) + 1; d.due = d.stage < GAPS.length ? t + GAPS[d.stage] : null; }); save(); updBadge(); }
      $('#rq').innerHTML = resultHTML(sc, tot, due.length ? `<p class="mut">Đã ghi nhận. Lần ôn tiếp theo được hẹn tự động.</p>` : '');
    });
  };
}
function renderTest(n) {
  const L = levelOf(n); if (!L || !L.lessons.some(hasContent)) { location.hash = '#/review'; return; }
  const p = P();
  app.innerHTML = `<a class="back" href="#/review">‹ Ôn tập</a><h1>📝 Kiểm tra cấp ${n}</h1><p class="mut">${esc(L.name)} · 15 câu trộn từ các bài. Đạt từ 80% (12 câu) nhận huy hiệu.${p.badges[n] ? ' Bạn đã đạt rồi, làm lại để luyện thêm.' : ''}</p><section class="card"><div id="tq"></div></section>`;
  quizUI($('#tq'), pickQs(L.lessons.filter(hasContent), 15), (sc, tot) => {
    const pass = sc / tot >= 0.8;
    if (pass) { P().badges[n] = true; save(); }
    $('#tq').innerHTML = resultHTML(sc, tot, pass ? `<p style="font-size:44px;margin:6px 0">🏅</p><p><b>Chúc mừng! Bạn đã hoàn thành cấp ${n}.</b></p>` : `<p class="mut">Cần 12/15 để đạt. Xem lại các bài còn yếu rồi thử lại nhé.</p><button class="btn ghost small" onclick="route()">↺ Làm lại</button>`);
    if (pass) celebrate($('#tq'));
  });
}
function renderFlash() {
  const p = P();
  let deck = LESSONS.filter(l => hasContent(l) && p.done[l.id]);
  const note = deck.length ? 'Các bài bạn đã học' : 'Bạn chưa học bài nào nên đang hiện tất cả các bài';
  if (!deck.length) deck = LESSONS.filter(hasContent);
  let i = 0;
  app.innerHTML = `<a class="back" href="#/review">‹ Ôn tập</a><h1>🃏 Flashcard</h1><p class="mut">${note}. Chạm vào thẻ để lật.</p><div class="flash"><div class="fcard" id="fc"></div></div><div class="row" style="justify-content:space-between"><button class="btn ghost" id="pv">‹ Trước</button><span class="mut" id="fn"></span><button class="btn" id="nx">Sau ›</button></div>`;
  const draw = () => {
    const l = deck[i], f = l.formula[0], ex = l.ex[0];
    $('#fc').className = 'fcard';
    $('#fc').innerHTML = `<div class="face front"><div class="ic">${l.icon}</div><h2 style="margin:8px 0 2px">${esc(l.title)}</h2><div class="en-t">${esc(l.en)}</div><p class="mut">Nhớ công thức không? Chạm để lật</p></div>
    <div class="face back"><div class="fk mut">${esc(f.k)}</div><div class="blocks">${f.parts.map(p => `<span class="blk ${p[0]}">${esc(p[1])}</span>`).join('')}</div>${say(ex.en, ex.vi)}<p class="tip" style="font-size:14.5px;margin-top:8px">${l.tip}</p></div>`;
    $('#fn').textContent = `${i + 1}/${deck.length}`;
  };
  $('#fc').onclick = e => { if (!e.target.closest('.spk')) $('#fc').classList.toggle('flip'); };
  $('#pv').onclick = () => { i = (i - 1 + deck.length) % deck.length; draw(); };
  $('#nx').onclick = () => { i = (i + 1) % deck.length; draw(); };
  draw();
}
function renderCompare() {
  const C = window.COMPARE || [];
  app.innerHTML = `<a class="back" href="#/review">‹ Ôn tập</a><h1>⚖️ Những cặp hay nhầm</h1>` + C.map(c => card(c.icon, esc(c.title),
    `<table class="cmp"><tr><th></th><th>${esc(c.cols[0])}</th><th>${esc(c.cols[1])}</th></tr>${c.rows.map(r => `<tr><td>${esc(r[0])}</td><td>${esc(r[1])}</td><td>${esc(r[2])}</td></tr>`).join('')}</table>
    <div style="margin-top:8px">${c.ex.map(e => say(e[0], e[1])).join('')}</div><p class="tip" style="margin-top:8px">${c.tip}</p>`)).join('');
}

let notesState = { topic: '', q: '', all: false };
function renderNotes() {
  const p = P(), S = notesState;
  const anyDone = LESSONS.some(l => p.done[l.id]);
  let h = `<h1>📒 Sổ tay</h1><p class="mut">Tất cả công thức và mẫu câu, tra nhanh khi cần nhắn khách.</p>
  <input class="search" id="sq" placeholder="🔍 Tìm: check-in, phòng, will…" value="${esc(S.q)}">
  <div class="chips" id="tp"><button data-k="" class="${S.topic ? '' : 'on'}">Tất cả</button>${Object.keys(TOPICS).map(k => `<button data-k="${k}" class="${S.topic === k ? 'on' : ''}">${TOPICS[k]}</button>`).join('')}</div>
  <div class="chips" id="al"><button data-a="0" class="${S.all ? '' : 'on'}">Bài đã học</button><button data-a="1" class="${S.all ? 'on' : ''}">Mọi bài</button></div><div id="nl"></div>`;
  app.innerHTML = h;
  const list = () => {
    const q = norm(S.q);
    const ls = LESSONS.filter(l => hasContent(l) && (S.all || !anyDone || p.done[l.id]));
    let out = !anyDone && !S.all ? `<p class="mut">Bạn chưa học bài nào nên đang hiện mọi bài.</p>` : '';
    for (const l of ls) {
      const items = l.ex.concat(l.use).filter(e => (!S.topic || e.k === S.topic) && (!q || norm(plain(e.en) + ' ' + e.vi).includes(q) || norm(l.title).includes(q)));
      const showF = !S.topic && (!q || norm(l.title + ' ' + l.en).includes(q));
      if (!items.length && !showF) continue;
      out += card(l.icon, `<a href="#/lesson/${l.id}" style="text-decoration:none;color:inherit">${esc(l.title)}</a>`, (showF ? formulaHTML(l) : '') + items.map(e => say(e.en, e.vi, 'copy', e.k)).join(''));
    }
    $('#nl').innerHTML = out || `<p class="mut">Không tìm thấy. Thử từ khóa khác nhé.</p>`;
  };
  $('#sq').oninput = e => { S.q = e.target.value; list(); };
  $$('#tp button').forEach(b => b.onclick = () => { S.topic = b.dataset.k; $$('#tp button').forEach(x => x.classList.toggle('on', x === b)); list(); });
  $$('#al button').forEach(b => b.onclick = () => { S.all = b.dataset.a === '1'; $$('#al button').forEach(x => x.classList.toggle('on', x === b)); list(); });
  list();
}

function renderProgress() {
  const p = P();
  let h = `<h1>📈 Tiến độ</h1>`;
  h += card('👤', 'Ai đang học?', `<div class="prow">${Object.keys(DB.profiles).map(k => `<button data-k="${k}" class="${k === DB.cur ? 'on' : ''}">${esc(DB.profiles[k].name)}</button>`).join('')}<button id="addp">＋ Thêm</button></div><div class="row" style="margin-top:10px"><button class="btn ghost small" id="ren">✏️ Đổi tên</button><button class="btn ghost small" id="delp">🗑 Xóa hồ sơ này</button></div><p class="mut">Mỗi người có tiến độ riêng trên máy này.</p>`);
  h += card('📊', 'Theo cấp', LEVELS.map(L => { const n = L.lessons.filter(l => p.done[l.id]).length, pc = Math.round(n / L.lessons.length * 100); return `<div class="lvbar"><b>Cấp ${L.level} · ${esc(L.name)}</b> <span class="mut">${n}/${L.lessons.length}</span><div class="bar"><i style="width:${pc}%;background:${L.color}"></i></div></div>`; }).join(''));
  h += card('🏅', 'Huy hiệu', `<div class="badges">${LEVELS.map(L => `<div class="bdg ${p.badges[L.level] ? 'got' : ''}"><span class="bi">${p.badges[L.level] ? '🏅' : '🔒'}</span>Cấp ${L.level}<br><small>${esc(L.name)}</small></div>`).join('')}</div>`);
  const vs = voices;
  h += card('🔊', 'Giọng đọc', `<label class="mut">Giọng</label><select id="vc"><option value="">Tự chọn giọng Mỹ tốt nhất</option>${vs.map(v => `<option ${v.name === DB.set.voice ? 'selected' : ''}>${esc(v.name)}</option>`).join('')}</select>
    <label class="mut" style="display:block;margin-top:10px">Tốc độ: <b id="rv">${DB.set.rate}</b> (bấm loa lần 2 sẽ đọc chậm hơn nữa)</label><input type="range" id="rt" min="0.5" max="1.2" step="0.05" value="${DB.set.rate}">
    ${say('Welcome to our homestay. Your room is ready.', 'Nghe thử')}
    <p class="mut">Trên iPhone: Cài đặt › Trợ năng › Nội dung được đọc › Giọng nói › Tiếng Anh, tải giọng “Ava (Nâng cao)” hoặc “Zoe” để nghe tự nhiên hơn.</p>`);
  h += card('💾', 'Sao lưu tiến độ', `<p class="mut">Tiến độ lưu ngay trên máy. Khi đổi điện thoại, bấm “Sao lưu” để tải file về, rồi “Khôi phục” trên máy mới.</p><div class="row"><button class="btn" id="exp">⬇️ Sao lưu</button><label class="btn ghost">⬆️ Khôi phục<input type="file" id="imp" accept=".json,application/json" hidden></label></div><p style="margin-top:14px"><button class="btn ghost small" id="rst">Xóa tiến độ của ${esc(prof().name)}</button></p>`);
  app.innerHTML = h;
  $$('.prow button[data-k]').forEach(b => b.onclick = () => { DB.cur = b.dataset.k; save(); renderProgress(); toast('Đang học: ' + prof().name); });
  $('#addp').onclick = () => { const n = prompt('Tên người học mới:'); if (!n || !n.trim()) return; const k = 'p' + Date.now(); DB.profiles[k] = { name: n.trim().slice(0, 20), p: {} }; DB.cur = k; save(); renderProgress(); };
  $('#ren').onclick = () => { const n = prompt('Tên mới:', prof().name); if (!n || !n.trim()) return; prof().name = n.trim().slice(0, 20); save(); renderProgress(); };
  $('#delp').onclick = () => { if (Object.keys(DB.profiles).length < 2) { toast('Phải còn ít nhất 1 hồ sơ'); return; } if (!confirm('Xóa hồ sơ “' + prof().name + '” và toàn bộ tiến độ của hồ sơ này?')) return; delete DB.profiles[DB.cur]; DB = fixDB(DB); save(); renderProgress(); };
  $('#vc').onchange = e => { DB.set.voice = e.target.value; save(); };
  $('#rt').oninput = e => { DB.set.rate = +e.target.value; $('#rv').textContent = DB.set.rate; save(); };
  $('#exp').onclick = () => {
    const blob = new Blob([JSON.stringify(DB, null, 1)], { type: 'application/json' });
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob);
    a.download = 'ngu-phap-sao-luu-' + new Date().toISOString().slice(0, 10) + '.json'; document.body.appendChild(a); a.click(); a.remove();
    toast('Đã tạo file sao lưu');
  };
  $('#imp').onchange = e => {
    const f = e.target.files[0]; if (!f) return;
    const r = new FileReader();
    r.onload = () => { try { const d = JSON.parse(r.result); if (!d.profiles) throw 0; if (!confirm('Thay toàn bộ tiến độ hiện tại bằng file này?')) return; DB = fixDB(d); save(); toast('Đã khôi phục'); renderProgress(); } catch (x) { toast('File không đúng định dạng'); } };
    r.readAsText(f);
  };
  $('#rst').onclick = () => { if (confirm('Xóa toàn bộ tiến độ của ' + prof().name + '? Không hoàn tác được.')) { prof().p = {}; save(); renderProgress(); toast('Đã xóa'); } };
}

/* ---------- sự kiện chung ---------- */
document.addEventListener('click', e => {
  const s = e.target.closest('.spk'); if (s) { e.preventDefault(); speak(s); return; }
  const c = e.target.closest('.copy');
  if (c) {
    const t = c.dataset.t;
    (navigator.clipboard ? navigator.clipboard.writeText(t) : Promise.reject()).then(() => toast('Đã chép: ' + t)).catch(() => {
      const ta = document.createElement('textarea'); ta.value = t; document.body.appendChild(ta); ta.select(); try { document.execCommand('copy'); toast('Đã chép'); } catch (x) { } ta.remove();
    });
  }
});
window.addEventListener('hashchange', route);
route();
