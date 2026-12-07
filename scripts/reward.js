window.BYS = window.BYS || {};

BYS.reward = (function () {
  const U = () => BYS.util;

  function confetti(host, count) {
    if (U().reducedMotion()) return;
    const colors = ['#8CB5DF', '#FFB8CB', '#FFE48F', '#B7E3D0', '#fff', '#C9B8F0'];
    let out = '';
    for (let i = 0; i < count; i++) {
      const c = colors[i % colors.length];
      const left = Math.random() * 100;
      const delay = Math.random() * 2.2;
      const dur = 3 + Math.random() * 2.5;
      const size = 7 + Math.random() * 8;
      const round = Math.random() > 0.5 ? '50%' : '3px';
      out += `<i class="confetti" style="left:${left}%;background:${c};width:${size}px;height:${size * 1.4}px;border-radius:${round};animation-delay:${delay}s;animation-duration:${dur}s"></i>`;
    }
    host.insertAdjacentHTML('beforeend', `<div class="confetti-layer" aria-hidden="true">${out}</div>`);
  }

  function risingHearts(host, count) {
    if (U().reducedMotion()) return;
    let out = '';
    for (let i = 0; i < count; i++) {
      out += `<span class="rise-heart" style="left:${6 + Math.random() * 88}%;animation-delay:${Math.random() * 4}s;width:${14 + Math.random() * 16}px">${BYS.art.heart(i % 2 ? '#FF9DB5' : '#FFC2D1')}</span>`;
    }
    host.insertAdjacentHTML('beforeend', `<div class="hearts-layer" aria-hidden="true">${out}</div>`);
  }

  function fill(tpl, vars) {
    return String(tpl).replace(/\{(\w+)\}/g, (m, k) => (k in vars ? vars[k] : m));
  }

  function slotText(c) {
    const total = BYS.quizData.questions.length;
    const score = typeof BYS.lastScore === 'number' ? BYS.lastScore : total;
    const tpl = (score === total && c.rewardSlotPerfect) ? c.rewardSlotPerfect : c.rewardSlot;
    return fill(tpl, { score, total });
  }

  BYS.scenes.register('success', {
    enter(el) {
      const c = BYS.config.copy.success;
      const hasReward = !!BYS.config.copy.reward;
      el.innerHTML = `
        <div class="stack center">
          <div class="gift-wrap">${BYS.art.gift()}</div>
          <h1 class="headline bounce">${U().words(c.headline, 300)}</h1>
          <p class="support reveal d3">${c.support}</p>
          ${c.rewardSlot ? `<div class="reward-slot reveal d4">${slotText(c)}</div>` : ''}
          ${hasReward && c.button ? `<button class="btn btn-primary btn-medium reveal d5" id="openReward">${c.button}</button>` : ''}
          ${c.pdf && c.button
            ? `<a class="btn btn-primary btn-medium reveal d5" href="${c.pdf}" target="_blank" rel="noopener">${c.button}</a>`
            : (hasReward && c.button ? `<button class="btn btn-primary btn-medium reveal d5" id="openReward">${c.button}</button>` : '')}
        </div>`;
      confetti(el, 46);
      risingHearts(el, 10);
      BYS.scenes.after(() => el.querySelector('.gift-wrap').classList.add('open'), 700);
      const btn = el.querySelector('#openReward');
      if (btn) {
        let used = false;
        btn.addEventListener('click', () => {
          if (used) return; used = true;
          BYS.scenes.go('reward');
        });
      }
    }
  });

  BYS.scenes.register('reward', {
    enter(el) {
      const c = BYS.config.copy.reward || {};
      el.innerHTML = `
        <div class="stack center">
          <div class="moon-wrap float">${BYS.art.moon()}</div>
          ${c.headline ? `<h1 class="headline bounce">${U().words(c.headline, 200)}</h1>` : ''}
          ${c.support ? `<p class="support reveal d3">${c.support}</p>` : ''}
          ${c.note ? `<div class="reward-card"><div class="reward-emoji">🎁</div><p class="reward-note">${c.note}</p></div>` : ''}
        </div>`;
      risingHearts(el, 8);
    }
  });

  return { confetti, risingHearts };
})();
