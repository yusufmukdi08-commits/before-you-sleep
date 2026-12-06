/* Scene controller + util kecil. Tidak ada reload halaman antar scene. */
window.BYS = window.BYS || {};

BYS.util = {
  reducedMotion() {
    return window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  },
  /* Pecah teks jadi kata-kata yang muncul bertahap (staggered). */
  words(text, baseDelay) {
    return String(text).split(' ').map((w, i) =>
      `<span class="w" style="--i:${i};--base:${baseDelay || 0}ms">${w}</span>`
    ).join(' ');
  },
  pad(n) { return String(n).padStart(2, '0'); },
  html(str) {
    const t = document.createElement('template');
    t.innerHTML = str.trim();
    return t.content.firstElementChild;
  }
};

BYS.scenes = (function () {
  const defs = {};
  let current = null;
  let timers = [];
  let token = 0;

  function register(name, def) { defs[name] = def; }

  /* setTimeout yang otomatis dibatalkan saat scene berganti. */
  function after(fn, ms) {
    const myToken = token;
    const id = setTimeout(() => { if (myToken === token) fn(); }, ms);
    timers.push(id);
    return id;
  }

  function clearTimers() { timers.forEach(clearTimeout); timers = []; }

  function go(name, params) {
    const def = defs[name];
    if (!def) { console.warn('Scene tidak ditemukan:', name); return; }
    token++;
    clearTimers();
    const old = current;
    if (old && old.def.leave) { try { old.def.leave(); } catch (e) { console.error(e); } }

    const el = document.createElement('section');
    el.className = 'scene scene-' + name;
    el.dataset.scene = name;
    document.getElementById('app').appendChild(el);
    current = { name, def, el };
    document.body.dataset.scene = name;

    try { def.enter(el, params || {}); } catch (e) { console.error(e); }

    requestAnimationFrame(() => requestAnimationFrame(() => el.classList.add('in')));
    if (old) {
      old.el.classList.add('out');
      setTimeout(() => old.el.remove(), BYS.config.timing.sceneFade + 80);
    }
  }

  return { register, go, after, get current() { return current; } };
})();

/* Dekorasi melayang di latar belakang (bintang, awan, hati). */
BYS.initDeco = function () {
  const deco = document.getElementById('deco');
  const items = [];
  const rnd = (a, b) => a + Math.random() * (b - a);
  for (let i = 0; i < 9; i++) items.push({ t: 'star', x: rnd(4, 94), y: rnd(3, 90), s: rnd(12, 24), d: rnd(0, 4) });
  for (let i = 0; i < 4; i++) items.push({ t: 'cloud', x: rnd(-6, 80), y: rnd(6, 86), s: rnd(70, 120), d: rnd(0, 6) });
  for (let i = 0; i < 5; i++) items.push({ t: 'heart', x: rnd(6, 92), y: rnd(10, 92), s: rnd(12, 20), d: rnd(0, 5) });
  deco.innerHTML = items.map(o => {
    const svg = o.t === 'star' ? BYS.art.star() : o.t === 'cloud' ? BYS.art.cloud() : BYS.art.heart('#FFC2D1');
    return `<span class="deco deco-${o.t}" style="left:${o.x}%;top:${o.y}%;width:${o.s}px;animation-delay:${o.d}s">${svg}</span>`;
  }).join('');
};
