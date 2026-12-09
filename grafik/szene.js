/* Heldenklasse – Hintergründe und Symbole. */
(function () {
  const HK = (window.HK = window.HK || {});
  HK.grafik = HK.grafik || {};
  const OL = '#1b1b22';

  /* Burg bei Abendsonne. Rechts ein dunkles Nebelfeld, das nur im Bosskampf erscheint. */
  HK.grafik.szene = function () {
    let s = `<svg class="szene-svg" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMax slice" xmlns="http://www.w3.org/2000/svg">`;
    s += `<defs><linearGradient id="hk-himmel" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e8955a"/><stop offset=".55" stop-color="#f2b766"/><stop offset="1" stop-color="#f6cf8e"/></linearGradient>`;
    s += `<radialGradient id="hk-sonne"><stop offset="0" stop-color="#fff6d6"/><stop offset=".5" stop-color="#fff0c4" stop-opacity=".9"/><stop offset="1" stop-color="#fff0c4" stop-opacity="0"/></radialGradient>`;
    s += `<linearGradient id="hk-dunkel" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#2a1840" stop-opacity="0"/><stop offset=".35" stop-color="#2a1840" stop-opacity=".55"/><stop offset="1" stop-color="#1a0e2a" stop-opacity=".85"/></linearGradient></defs>`;
    s += `<rect width="1600" height="900" fill="url(#hk-himmel)"/>`;
    s += `<circle cx="560" cy="300" r="190" fill="url(#hk-sonne)"/><circle cx="560" cy="300" r="70" fill="#fff0c4"/>`;
    s += `<g class="wolke" fill="#fbe3b4"><ellipse cx="200" cy="150" rx="110" ry="28"/><ellipse cx="270" cy="128" rx="70" ry="26"/><ellipse cx="760" cy="210" rx="90" ry="20"/><ellipse cx="1180" cy="120" rx="120" ry="26"/><ellipse cx="1250" cy="100" rx="60" ry="22"/></g>`;
    // ferne Berge
    s += `<path d="M0,560 L140,420 L250,500 L400,360 L560,500 L700,420 L860,520 L1000,400 L1160,520 L1320,430 L1480,520 L1600,460 L1600,640 L0,640 Z" fill="#d99a6c"/>`;
    s += `<path d="M400,360 L440,400 L420,404 L400,388 L380,410 L362,398 Z M1000,400 L1036,436 L1000,430 L980,446 L968,428 Z" fill="#f6dcc0"/>`;
    // Burg
    s += `<g fill="#b8724a" stroke="${OL}" stroke-width="4" stroke-linejoin="round">`;
    s += `<path d="M90,640 L90,450 L120,450 L120,430 L140,430 L140,450 L170,450 L170,380 L190,350 L210,380 L210,450 L280,450 L280,400 L300,400 L300,380 L320,380 L320,400 L340,400 L340,640 Z"/>`;
    s += `<path d="M170,380 L190,330 L210,380 Z" fill="#8c3b2e"/></g>`;
    s += `<g fill="#3b2a1a"><rect x="182" y="400" width="14" height="22" rx="7"/><rect x="300" y="430" width="12" height="18" rx="6"/><path d="M200,640 L200,560 Q225,530 250,560 L250,640 Z"/></g>`;
    s += `<rect x="186" y="404" width="6" height="10" fill="#f0b44c"/>`;
    s += `<path d="M190,330 L190,296" stroke="${OL}" stroke-width="4"/><path class="fahne" d="M190,298 L232,306 L190,318 Z" fill="#a33a2e" stroke="${OL}" stroke-width="3" stroke-linejoin="round"/>`;
    // Hügel
    s += `<path d="M0,660 Q300,560 640,640 Q980,560 1300,630 Q1460,600 1600,620 L1600,900 L0,900 Z" fill="#7d9a3e"/>`;
    s += `<path d="M0,760 Q380,700 760,740 Q1180,690 1600,730 L1600,900 L0,900 Z" fill="#5a7630"/>`;
    s += `<path d="M0,850 Q500,820 900,840 Q1300,820 1600,840 L1600,900 L0,900 Z" fill="#4a6328"/>`;
    // Bossseite: Nebel und Felsen
    s += `<g class="bossnebel"><rect x="700" y="0" width="900" height="900" fill="url(#hk-dunkel)"/>`;
    s += `<path d="M1180,760 L1210,640 L1280,600 L1360,630 L1420,580 L1500,620 L1560,700 L1600,690 L1600,780 Z" fill="#3a2a4a" stroke="${OL}" stroke-width="4" stroke-linejoin="round"/>`;
    s += `<g class="nebel" fill="#7a5aa0" opacity=".45"><ellipse cx="1200" cy="760" rx="260" ry="40"/><ellipse cx="1450" cy="720" rx="200" ry="34"/></g></g>`;
    return s + `</svg>`;
  };

  /* Werte-Symbole (viewBox 0 0 64 64) */
  const SYMBOLE = {
    willenskraft: (f) => `<path class="o" d="M32,6 C40,18 50,24 48,40 C47,52 40,58 32,58 C22,58 15,51 16,40 C17,30 24,28 26,18 C30,24 31,28 30,34 C36,28 36,16 32,6 Z" fill="${f}"/><path d="M32,30 C37,36 40,40 39,47 C38,52 35,54 32,54 C28,54 25,51 25,47 C25,41 30,38 32,30 Z" fill="#fff" opacity=".55"/>`,
    mut: (f) => `<path class="o" d="M32,56 C14,44 6,34 6,22 C6,13 13,7 21,7 C26,7 30,10 32,14 C34,10 38,7 43,7 C51,7 58,13 58,22 C58,34 50,44 32,56 Z" fill="${f}"/><path d="M14,20 C14,15 18,12 22,12" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".7"/>`,
    fokus: (f) => `<path class="o" d="M4,32 C14,16 50,16 60,32 C50,48 14,48 4,32 Z" fill="#fff"/><circle class="o" cx="32" cy="32" r="13" fill="${f}"/><circle cx="32" cy="32" r="6" fill="${OL}"/><circle cx="28" cy="28" r="3" fill="#fff"/>`,
    teamgeist: (f) => `<circle class="o" cx="16" cy="22" r="8" fill="${f}"/><circle class="o" cx="48" cy="22" r="8" fill="${f}"/><path class="o" d="M4,54 C4,40 10,34 16,34 C22,34 28,40 28,54 Z" fill="${f}"/><path class="o" d="M36,54 C36,40 42,34 48,34 C54,34 60,40 60,54 Z" fill="${f}"/><circle class="o" cx="32" cy="26" r="9" fill="#fff"/><path class="o" d="M18,58 C18,44 24,38 32,38 C40,38 46,44 46,58 Z" fill="#fff"/>`,
  };
  HK.grafik.symbol = function (wert, farbe) {
    return `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">${SYMBOLE[wert](farbe)}</svg>`;
  };

  HK.grafik.krone = function () {
    return `<svg viewBox="0 0 64 48" xmlns="http://www.w3.org/2000/svg"><path class="o" d="M6,40 L4,12 L18,24 L32,6 L46,24 L60,12 L58,40 Z" fill="#ffcf3a"/><rect class="o" x="6" y="38" width="52" height="7" rx="2" fill="#e0a82c"/><circle class="o" cx="32" cy="26" r="4.5" fill="#e0463a"/><circle cx="18" cy="30" r="3" fill="#2f7fd8"/><circle cx="46" cy="30" r="3" fill="#3aa35a"/></svg>`;
  };

  /* Truhe: groesse 'klein'|'gross', offen true/false, glanz = Rahmenfarbe der Seltenheit */
  HK.grafik.truhe = function (gross, offen, glanz) {
    const holz = gross ? '#7a3f22' : '#8b5a33', band = gross ? '#e0b23c' : '#8a8f9b';
    let s = `<svg class="truhe-svg" viewBox="-80 -110 160 130" xmlns="http://www.w3.org/2000/svg">`;
    if (offen) s += `<g class="truhe-licht"><path d="M-50,-40 L-90,-110 L90,-110 L50,-40 Z" fill="${glanz || '#fff3b0'}" opacity=".55"/></g>`;
    s += `<ellipse cx="0" cy="12" rx="66" ry="7" fill="#000" opacity=".3"/>`;
    s += `<path class="o" d="M-60,-40 L60,-40 L56,10 L-56,10 Z" fill="${holz}"/>`;
    s += `<path d="M-56,-20 L56,-20" stroke="#000" stroke-width="2" opacity=".25"/>`;
    s += `<rect class="o" x="-44" y="-40" width="12" height="50" fill="${band}"/><rect class="o" x="32" y="-40" width="12" height="50" fill="${band}"/>`;
    if (offen) {
      s += `<path class="o" d="M-60,-40 L-56,-86 Q0,-104 56,-86 L60,-40 Q0,-56 -60,-40 Z" fill="${holz}" transform="translate(0,-16) rotate(-8 0 -40)"/>`;
      s += `<ellipse cx="0" cy="-40" rx="56" ry="8" fill="#2a1408"/>`;
    } else {
      s += `<path class="o" d="M-60,-40 Q-60,-82 0,-84 Q60,-82 60,-40 Z" fill="${holz}"/>`;
      s += `<path class="o" d="M-44,-40 Q-44,-76 -32,-80 L-32,-40 Z M44,-40 Q44,-76 32,-80 L32,-40 Z" fill="${band}"/>`;
      s += `<rect class="o" x="-10" y="-50" width="20" height="22" rx="3" fill="${band}"/><circle cx="0" cy="-42" r="3.5" fill="${OL}"/>`;
    }
    return s + `</svg>`;
  };

  /* Wappen für den Ruhebildschirm */
  HK.grafik.wappen = function () {
    return `<svg viewBox="0 0 200 230" xmlns="http://www.w3.org/2000/svg"><path class="o" d="M100,12 L184,40 Q186,150 100,216 Q14,150 16,40 Z" fill="#2f55a8" style="stroke-width:6"/><path d="M100,30 L166,52 Q166,140 100,194 Z" fill="#203d7e"/><path class="o" d="M96,44 L104,44 L106,160 L100,172 L94,160 Z" fill="#e8f1fb" style="stroke-width:4"/><rect class="o" x="66" y="150" width="68" height="12" rx="4" fill="#e0b23c" style="stroke-width:4"/><rect class="o" x="94" y="162" width="12" height="26" fill="#3b2a1a" style="stroke-width:4"/><circle class="o" cx="100" cy="194" r="8" fill="#e0b23c" style="stroke-width:4"/><path class="o" d="M54,86 L64,66 L74,86 Z M126,86 L136,66 L146,86 Z" fill="#ffcf5a" style="stroke-width:3"/></svg>`;
  };
})();
