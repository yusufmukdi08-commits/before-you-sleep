/* Development preview — hanya aktif jika URL punya ?preview=true */
(function () {
  const BYS = window.BYS;
  if (new URLSearchParams(location.search).get('preview') !== 'true') return;

  const S = BYS.scenes;
  const items = [
    ['Welcome — Initial State', () => S.go('welcome', { state: 0 })],
    ['Welcome — Button State 02', () => S.go('welcome', { state: 1 })],
    ['Welcome — Button State 03', () => S.go('welcome', { state: 2 })],
    ['Welcome — Giant Button', () => S.go('welcome', { state: 3 })],
    ['Are You Ready', () => S.go('ready')],
    ['Animated Introduction', () => S.go('intro')],
    ['Question 01', () => S.go('quiz', { index: 0, fresh: true })],
    ['Question 02', () => S.go('quiz', { index: 1 })],
    ['Question 03', () => S.go('quiz', { index: 2 })],
    ['Question 04', () => S.go('quiz', { index: 3 })],
    ['Question 05', () => S.go('quiz', { index: 4 })],
    ['Success Ending', () => S.go('success')],
    ['Failed Ending', () => S.go('failed')],
    ['Reward Placeholder', () => S.go('reward')]
  ];

  document.addEventListener('DOMContentLoaded', () => {
    const wrap = document.createElement('div');
    wrap.id = 'devpanel';
    wrap.innerHTML = `
      <button class="dev-toggle" type="button" aria-expanded="false">DEV</button>
      <div class="dev-body" hidden>
        <p class="dev-title">Preview mode</p>
        ${BYS.quizData.answerKeyFinal ? '' : '<p class="dev-warn">⚠ Answer key masih sementara</p>'}
        <div class="dev-list">
          ${items.map((it, i) => `<button type="button" data-i="${i}">${it[0]}</button>`).join('')}
        </div>
        <div class="dev-sim">
          <label>Simulasi skor
            <select id="devScore">${[0, 1, 2, 3, 4, 5].map(n => `<option value="${n}">${n} / 5</option>`).join('')}</select>
          </label>
          <button type="button" id="devSim">Hitung &amp; tampilkan hasil</button>
          <button type="button" id="devReset">Reset experience</button>
        </div>
      </div>`;
    document.body.appendChild(wrap);
    const toggle = wrap.querySelector('.dev-toggle');
    const body = wrap.querySelector('.dev-body');
    toggle.addEventListener('click', () => {
      body.hidden = !body.hidden;
      toggle.setAttribute('aria-expanded', String(!body.hidden));
    });
    wrap.querySelectorAll('.dev-list button').forEach(b =>
      b.addEventListener('click', () => { items[+b.dataset.i][1](); body.hidden = true; toggle.setAttribute('aria-expanded', 'false'); }));
    wrap.querySelector('#devSim').addEventListener('click', () => {
      const n = +wrap.querySelector('#devScore').value;
      S.go('calculating', { forceScore: n });
      body.hidden = true;
    });
    wrap.querySelector('#devReset').addEventListener('click', () => {
      BYS.state.reset(); S.go('welcome', { state: 0 }); body.hidden = true;
    });
  });
})();
