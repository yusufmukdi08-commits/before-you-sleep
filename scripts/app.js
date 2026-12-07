/* Logic utama: welcome, ready, intro, quiz, calculating, failed. */
(function () {
  const BYS = window.BYS;
  const cfg = BYS.config;
  const U = BYS.util;
  const S = BYS.scenes;

  /* ---------- State ---------- */
  BYS.state = {
    answers: [],
    reset() { this.answers = []; },
    score() {
      return BYS.quizData.questions.reduce(
        (sum, q, i) => sum + (this.answers[i] === q.correct ? 1 : 0), 0);
    }
  };

  /* ================= SCENE 01 — WELCOME ================= */
  S.register('welcome', {
    enter(el, params) {
      const c = cfg.copy.welcome;
      el.innerHTML = `
        <div class="stack center">
          <div class="moon-wrap float">${BYS.art.moon()}</div>
          <h1 class="headline bounce">${U.words(c.headline, 200)}</h1>
          <p class="support reveal d2">${c.support}</p>
          <p class="ask reveal d3">${c.question}</p>
          <div class="btn-stage" data-state="0">
            <button class="btn btn-primary btn-yes" type="button">${c.yes}</button>
            <button class="btn btn-soft btn-no" type="button">${c.no}</button>
          </div>
        </div>`;
      const stage = el.querySelector('.btn-stage');
      const yes = el.querySelector('.btn-yes');
      const no = el.querySelector('.btn-no');
      let state = 0, locked = false, armed = true, done = false;

      function setState(n, viaNo) {
        state = n;
        stage.dataset.state = String(n);
        if (n === 3) {
          yes.innerHTML = `<span class="giant-label">${c.giant}</span>`;
          yes.classList.add('is-giant', 'pop');
          no.setAttribute('tabindex', '-1');
          no.setAttribute('aria-hidden', 'true');
          armed = false;
          S.after(() => { armed = true; }, cfg.timing.giantArmDelay);
        } else {
          yes.classList.remove('is-giant');
          no.removeAttribute('tabindex'); no.removeAttribute('aria-hidden');
          yes.innerHTML = c.yes;
        }
        if (viaNo) stage.classList.add('via-no');
        else stage.classList.remove('via-no');
        if (n > 0 && n < 3) {
          [yes, no].forEach(b => { b.classList.remove('boing'); void b.offsetWidth; b.classList.add('boing'); });
        }
      }

      function lock() { locked = true; S.after(() => { locked = false; }, cfg.timing.welcomeTapLock); }

      yes.addEventListener('click', () => {
        if (done) return;
        if (state === 3) {
          if (!armed) return;
          done = true;
          yes.classList.add('zoom-out');
          S.after(() => S.go('ready'), 380);
          return;
        }
        if (locked) return;
        lock();
        setState(state + 1, false);
      });

      no.addEventListener('click', () => {
        if (done || state === 3) return;
        setState(3, true);
      });

      if (params.state) setState(Math.min(3, params.state), false);
    }
  });

  /* ================= SCENE 02 — ARE YOU READY ================= */
  S.register('ready', {
    enter(el) {
      const c = cfg.copy.ready;
      el.innerHTML = `
        <div class="stack center">
          <div class="gift-wrap small">${BYS.art.gift()}</div>
          <p class="copy-line big reveal d1">${c.lines[0]}</p>
          <p class="copy-line reveal d2">${c.lines[1]}</p>
          <p class="copy-line big reveal d3">${c.lines[2]}</p>
          <div class="ready-stage">
            <button class="btn btn-primary ready-btn" data-size="0" type="button">${c.button}</button>
          </div>
        </div>`;
      const btn = el.querySelector('.ready-btn');
      let size = 0, locked = false, done = false;
      btn.addEventListener('click', () => {
        if (done || locked) return;
        locked = true;
        S.after(() => { locked = false; }, cfg.timing.readyTapLock);
        if (size < 2) {
          size++;
          btn.dataset.size = String(size);
          btn.classList.remove('boing'); void btn.offsetWidth; btn.classList.add('boing');
        } else {
          done = true;
          btn.classList.add('pop-away');
          S.after(() => S.go('intro'), cfg.timing.readyFinalDelay);
        }
      });
    }
  });

  /* ================= SCENE 03 — ANIMATED INTRO ================= */
  S.register('intro', {
    enter(el) {
      const frames = cfg.intro.frames;
      const photo = cfg.assets.dennyPhoto;
      const fb = cfg.assets.dennyPlaceholder;
      el.innerHTML = `
        <div class="intro-viewport">
          <div class="intro-track">
            ${frames.map(f => `
              <div class="intro-frame${f.big ? ' is-big' : ''}" data-frame="${f.id}">
                ${f.photo ? `<div class="polaroid"><img src="${photo}" alt="Denny Caknan" onerror="this.onerror=null;this.src='${fb}'"></div>` : ''}
                <p class="intro-text">${U.words(f.text, f.photo ? 500 : 150)}</p>
              </div>`).join('')}
          </div>
        </div>
        <div class="intro-glow" aria-hidden="true"></div>`;
      const track = el.querySelector('.intro-track');
      const fr = el.querySelectorAll('.intro-frame');
      track.style.transitionDuration = cfg.intro.scrollDuration + 'ms';
      let i = 0;
      function show(n) {
        fr.forEach((f, k) => f.classList.toggle('active', k === n));
        track.style.transform = `translateY(${-n * 100}%)`;
        S.after(() => {
          if (n + 1 < frames.length) show(n + 1);
          else S.after(() => S.go('quiz', { index: 0, fresh: true }), cfg.timing.introExitDelay);
        }, frames[n].duration);
      }
      show(i);
    }
  });

  /* ================= SCENE 04 — QUIZ ================= */
  S.register('quiz', {
    enter(el, params) {
      const data = BYS.quizData;
      const index = params.index || 0;
      const total = data.questions.length;
      const q = data.questions[index];
      const c = cfg.copy.quiz;
      if (params.fresh) BYS.state.reset();
      BYS.state.answers[index] = undefined;

      const bars = Array.from({ length: 18 }, (_, k) => `<i style="--k:${k}"></i>`).join('');
      const player = q.audio ? `
        <div class="player" data-playing="false" data-state="loading">
          <div class="disc"><div class="disc-hole"></div></div>
          <div class="wave" aria-hidden="true">${bars}</div>
          <button class="play-btn" type="button" aria-label="${c.playLabel}">${BYS.art.play}</button>
          <p class="audio-note" hidden></p>
        </div>` : '';

      el.innerHTML = `
        <div class="quiz-wrap">
          <div class="quiz-top">
            <p class="progress-label">${c.progress.replace('{n}', U.pad(index + 1)).replace('{total}', U.pad(total))}</p>
            <div class="progress"><div class="progress-fill" style="width:${(index / total) * 100}%"></div></div>
          </div>
          <h2 class="question reveal d1">${q.prompt}</h2>
          ${player}
          <div class="options">
            ${q.options.map((o, k) => `
              <button class="option reveal" style="--d:${0.25 + k * 0.08}s" type="button" data-id="${o.id}">
                <span class="opt-letter">${o.id}</span><span class="opt-text">${o.text}</span>
              </button>`).join('')}
          </div>
        </div>`;

      requestAnimationFrame(() => requestAnimationFrame(() => {
        const fill = el.querySelector('.progress-fill');
        if (fill) fill.style.width = ((index + 1) / total) * 100 + '%';
      }));

      if (BYS.bgm) BYS.bgm.questionEnter(!!q.audio);
      /* Audio */
      if (q.audio) {
        const p = el.querySelector('.player');
        const btn = p.querySelector('.play-btn');
        const note = p.querySelector('.audio-note');
        const render = st => {
          p.dataset.playing = st.playing ? 'true' : 'false';
          btn.innerHTML = st.playing ? BYS.art.pause : BYS.art.play;
          btn.setAttribute('aria-label', st.playing ? c.pauseLabel : c.playLabel);
          p.classList.toggle('blocked', !!st.blocked);
          if (!st.available && !st.playing && st.missing) {
            p.dataset.state = 'missing'; note.hidden = false; note.textContent = c.audioMissing;
          } else if (st.blocked) {
            p.dataset.state = 'blocked'; note.hidden = false; note.textContent = c.audioBlocked;
          } else {
            p.dataset.state = st.playing ? 'playing' : 'ready'; note.hidden = true;
          }
        };
        const a = BYS.audio.element;
        BYS.audio.load(q.audio, st => render(Object.assign({}, st, { missing: a.error != null })));
        BYS.audio.play();
        btn.addEventListener('click', () => {
          if (a.error) { render({ playing: false, available: false, missing: true }); return; }
          BYS.audio.toggle();
        });
      }

      /* Jawaban */
      const opts = el.querySelectorAll('.option');
      let locked = false;
      opts.forEach(btn => btn.addEventListener('click', () => {
        if (locked || BYS.state.answers[index] !== undefined) return;
        locked = true;
        BYS.state.answers[index] = btn.dataset.id;
        opts.forEach(o => { o.disabled = true; o.classList.add(o === btn ? 'selected' : 'dim'); });
        S.after(() => {
          if (index + 1 < total) S.go('quiz', { index: index + 1 });
          else S.go('calculating');
        }, cfg.timing.answerDelay);
      }));
    },
    leave() { BYS.audio.stop(); if (BYS.bgm) BYS.bgm.questionLeave(); }
  });

  /* ================= CALCULATING ================= */
  S.register('calculating', {
    enter(el, params) {
      const c = cfg.copy.calculating;
      el.innerHTML = `
        <div class="stack center">
          <div class="calc-orbit">
            <div class="moon-wrap float">${BYS.art.moon()}</div>
            <span class="orb o1">${BYS.art.star('#FFE48F')}</span>
            <span class="orb o2">${BYS.art.heart()}</span>
            <span class="orb o3">${BYS.art.star('#fff')}</span>
          </div>
          <h2 class="headline">${c.text}<span class="dots"><i>.</i><i>.</i><i>.</i></span></h2>
          <p class="support">${c.sub}</p>
        </div>`;
      const score = typeof params.forceScore === 'number' ? params.forceScore : BYS.state.score();
      BYS.lastScore = score;
      S.after(() => S.go(score >= cfg.passScore ? 'success' : 'failed'), cfg.timing.calculating);
    }
  });

  /* ================= FAILED ENDING ================= */
  S.register('failed', {
    enter(el) {
      const lines = cfg.copy.failed.lines;
      el.innerHTML = `
        <div class="stack center">
          <div class="moon-wrap sad-wrap">${BYS.art.moon('sad')}</div>
          <div class="failed-lines">
            ${lines.map((l, i) => `<p class="f-line${i === 0 ? ' first' : ''}${i === lines.length - 1 ? ' last' : ''}" data-i="${i}">${l}</p>`).join('')}
          </div>
        </div>`;
      const els = el.querySelectorAll('.f-line');
      els.forEach((p, i) => S.after(() => p.classList.add('show'), 500 + i * cfg.copy.failed.lineDelay));
    }
  });

  /* ---------- Boot ---------- */
  document.addEventListener('DOMContentLoaded', () => {
    BYS.initDeco();
    S.go('welcome');
  });
})();
