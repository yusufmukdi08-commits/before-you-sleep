/* Ilustrasi SVG sederhana (inline) — moon, gift, heart, star, cloud. */
window.BYS = window.BYS || {};

BYS.art = {
  moon(mood) {
    const sad = mood === 'sad';
    const eyes = sad
      ? `<circle cx="80" cy="104" r="6" fill="#34465B"/><circle cx="120" cy="104" r="6" fill="#34465B"/>
         <circle cx="82" cy="102" r="2" fill="#fff"/><circle cx="122" cy="102" r="2" fill="#fff"/>
         <path d="M68 90 l20 -6 M132 90 l-20 -6" stroke="#34465B" stroke-width="4" stroke-linecap="round"/>
         <path class="tear" d="M80 112 q-6 10 0 14 q6 -4 0 -14z" fill="#8CD0FF"/>`
      : `<path d="M70 104 q10 -12 20 0" stroke="#34465B" stroke-width="5" fill="none" stroke-linecap="round"/>
         <path d="M110 104 q10 -12 20 0" stroke="#34465B" stroke-width="5" fill="none" stroke-linecap="round"/>`;
    const mouth = sad
      ? `<path d="M88 134 q12 -9 24 0" stroke="#34465B" stroke-width="5" fill="none" stroke-linecap="round"/>`
      : `<path d="M88 124 q12 13 24 0" stroke="#34465B" stroke-width="5" fill="none" stroke-linecap="round"/>`;
    const arm = sad
      ? `<g class="wave-arm"><path d="M162 118 q20 -4 24 -26" stroke="#FFE48F" stroke-width="13" stroke-linecap="round" fill="none"/><circle cx="187" cy="86" r="11" fill="#FFF1B8"/></g>`
      : '';
    return `<svg class="art art-moon" viewBox="0 0 220 200" role="img" aria-label="Bulan lucu">
      <g class="moon-body">
        <circle cx="100" cy="100" r="72" fill="#FFF1B8"/>
        <circle cx="62" cy="68" r="9" fill="#FFE48F"/><circle cx="142" cy="136" r="12" fill="#FFE48F"/><circle cx="136" cy="64" r="6" fill="#FFE48F"/>
        <ellipse cx="62" cy="122" rx="10" ry="6.5" fill="#FFB3C6" opacity=".85"/>
        <ellipse cx="138" cy="122" rx="10" ry="6.5" fill="#FFB3C6" opacity=".85"/>
        ${eyes}${mouth}
      </g>${arm}
      <path class="tw tw1" d="M20 30 l4 9 9 4 -9 4 -4 9 -4 -9 -9 -4 9 -4z" fill="#fff"/>
      <path class="tw tw2" d="M196 40 l3 7 7 3 -7 3 -3 7 -3 -7 -7 -3 7 -3z" fill="#fff"/>
    </svg>`;
  },

  gift() {
    return `<svg class="art art-gift" viewBox="0 0 200 200" role="img" aria-label="Kotak hadiah lucu">
      <ellipse cx="100" cy="184" rx="62" ry="8" fill="#34465B" opacity=".08"/>
      <g class="gift-lid">
        <path d="M100 66 q-38 -44 -46 -10 q6 16 46 10z" fill="#FFB8CB"/>
        <path d="M100 66 q38 -44 46 -10 q-6 16 -46 10z" fill="#FFB8CB"/>
        <rect x="38" y="64" width="124" height="34" rx="11" fill="#8CB5DF"/>
        <rect x="91" y="64" width="18" height="34" fill="#FFB8CB"/>
        <circle cx="100" cy="62" r="9" fill="#FF9DB5"/>
      </g>
      <rect x="48" y="98" width="104" height="80" rx="12" fill="#B7D3EE"/>
      <rect x="91" y="98" width="18" height="80" fill="#FFB8CB"/>
      <circle cx="74" cy="132" r="4.5" fill="#34465B"/><circle cx="126" cy="132" r="4.5" fill="#34465B"/>
      <path d="M90 146 q10 9 20 0" stroke="#34465B" stroke-width="4" fill="none" stroke-linecap="round"/>
      <ellipse cx="62" cy="144" rx="7" ry="4.5" fill="#FFB3C6"/><ellipse cx="138" cy="144" rx="7" ry="4.5" fill="#FFB3C6"/>
    </svg>`;
  },

  heart(color) {
    return `<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="${color || '#FF9DB5'}" d="M12 21s-7.5-4.6-9.6-9.2C.9 8.4 2.7 4.5 6.4 4.5c2 0 3.6 1.1 4.6 2.7h2c1-1.6 2.6-2.7 4.6-2.7 3.7 0 5.5 3.9 4 7.3C19.500 16.400 12 21 12 21z"/></svg>`;
  },

  star(color) {
    return `<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="${color || '#fff'}" d="M12 1.500l2.600 6.600 6.900.5-5.300 4.500 1.700 6.800L12 16.200 6.100 19.900l1.700-6.800L2.500 8.600l6.900-.5z"/></svg>`;
  },

  cloud() {
    return `<svg viewBox="0 0 120 64" aria-hidden="true"><path fill="#fff" d="M30 60a24 24 0 0 1-2-47.900A30 30 0 0 1 86 18a22 22 0 0 1 6 42z"/></svg>`;
  },

  play: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M8 5.500v13l11-6.500z"/></svg>',
  pause: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M7 5h4v14H7zM13 5h4v14h-4z"/></svg>'
};
