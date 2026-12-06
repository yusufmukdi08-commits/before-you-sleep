/* Satu elemen <audio> saja => tidak mungkin ada dua audio bersamaan. */
window.BYS = window.BYS || {};

BYS.audio = (function () {
  const a = new Audio();
  a.loop = true;
  a.preload = 'auto';
  let src = null;
  const status = { playing: false, available: false, blocked: false };
  let listener = null;

  function emit() { if (listener) listener(Object.assign({}, status)); }

  a.addEventListener('playing', () => { status.playing = true; status.blocked = false; emit(); });
  a.addEventListener('pause', () => { status.playing = false; emit(); });
  a.addEventListener('canplay', () => { status.available = true; emit(); });
  a.addEventListener('error', () => {
    if (!src) return;
    status.available = false; status.playing = false; emit();
  });

  function load(path, cb) {
    stop();
    listener = cb || null;
    src = path;
    status.available = false; status.blocked = false; status.playing = false;
    a.src = path;
    a.load();
    emit();
  }

  function play() {
    if (!src) return Promise.resolve();
    const p = a.play();
    if (p && p.catch) {
      return p.catch(() => { status.blocked = true; status.playing = false; emit(); });
    }
    return Promise.resolve();
  }

  function pause() { a.pause(); }
  function toggle() { return a.paused ? play() : (pause(), Promise.resolve()); }

  function stop() {
    listener = null;
    src = null;
    a.pause();
    a.removeAttribute('src');
    try { a.load(); } catch (e) { /* ignore */ }
    status.playing = false; status.available = false; status.blocked = false;
  }

  return { load, play, pause, toggle, stop, get isPlaying() { return !a.paused; }, get element() { return a; } };
})();
