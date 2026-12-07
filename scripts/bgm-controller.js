window.BYS = window.BYS || {};

BYS.bgm = (function () {
  const cfg = () => Object.assign(
        { src: '', startOn: 'firstTap', volume: 0.35,, fadeOutMs: 700, fadeInMs: 1500, resumeDelayMs: 400, questionGraceMs: 2500 },
    (BYS.config && BYS.config.bgm) || {}
  );

  const el = new Audio();
  el.loop = true;
  el.preload = 'auto';
  el.volume = 0;

  let enabled = false, started = false, missing = false, needGesture = false;
  let tween = null, resumeTimer = null, pendingTimer = null, pending = false;

  const qEl = () => BYS.audio.element;

  function fadeTo(target, ms, done) {
    clearInterval(tween); tween = null;
    const from = el.volume, t0 = performance.now();
    if (ms <= 0) { el.volume = target; if (done) done(); return; }
    tween = setInterval(() => {
      const k = Math.min(1, (performance.now() - t0) / ms);
      el.volume = Math.max(0, Math.min(1, from + (target - from) * k));
      if (k >= 1) { clearInterval(tween); tween = null; if (done) done(); }
    }, 40);
  }

  function fadeIn() {
    if (!enabled || !started || missing) return;
    if (!qEl().paused) return;
    if (document.hidden) return;
    const p = el.play();
    const go = () => { needGesture = false; fadeTo(cfg().volume, cfg().fadeInMs); };
    if (p && p.then) p.then(go).catch(() => { needGesture = true; });
    else go();
  }

  function fadeOut() {
    if (el.paused) return;
    fadeTo(0, cfg().fadeOutMs, () => { if (!qEl().paused) el.pause(); });
  }

  function scheduleResume(delay) {
    clearTimeout(resumeTimer);
    resumeTimer = setTimeout(() => { if (qEl().paused) fadeIn(); }, delay);
  }

  function clearPending() { pending = false; clearTimeout(pendingTimer); }

  function init() {
    const c = cfg();
    if (!c.src) return;
    enabled = true;
    el.src = c.src;
    el.addEventListener('error', () => { missing = true; });

    const q = qEl();
    q.addEventListener('playing', () => { clearPending(); clearTimeout(resumeTimer); fadeOut(); });
    q.addEventListener('pause', () => { scheduleResume(pending ? cfg().questionGraceMs : cfg().resumeDelayMs); });
    q.addEventListener('error', () => { clearPending(); scheduleResume(0); });

        /* Tap pertama = izin browser untuk audio. Kalau ada tap lain saat musik sempat diblokir, coba lagi. */
    document.addEventListener('click', () => { if (needGesture) fadeIn(); }, true);
    document.addEventListener('click', function first() {
      document.removeEventListener('click', first, true);
      if (missing) return;
      if (cfg().startOn === 'quiz') {
        if (started) return;
        el.muted = true;
        const p = el.play();
        if (p && p.then) p.then(() => { el.pause(); el.muted = false; }).catch(() => { el.muted = false; });
      } else {
        started = true;
        fadeIn();
      }
    }, true);
      if (c.startOn !== 'quiz') { started = true; fadeIn(); }
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) { el.pause(); }
      else if (started && qEl().paused) { fadeIn(); }
    });
  }

  function questionEnter(hasAudio) {
    if (!enabled) return;
    started = true;
    clearPending();
    clearTimeout(resumeTimer);
    if (hasAudio) {
      pending = true;
      pendingTimer = setTimeout(() => { pending = false; scheduleResume(0); }, cfg().questionGraceMs);
    } else {
      scheduleResume(0);
    }
  }

  function questionLeave() {
    if (!enabled || !started) return;
    clearPending();
    scheduleResume(cfg().resumeDelayMs);
  }

  function stop() { started = false; clearPending(); clearTimeout(resumeTimer); fadeTo(0, 400, () => el.pause()); }

  init();
  return { questionEnter, questionLeave, stop, get element() { return el; } };
})();
