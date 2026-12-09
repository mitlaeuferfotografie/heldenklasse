/* Heldenklasse – Bosse. Jeder Boss ist eine Funktion, die ein SVG liefert.
   Ursprung (0,0) zwischen den Füßen. Kann später durch Bilddateien ersetzt werden. */
(function () {
  const HK = (window.HK = window.HK || {});
  HK.grafik = HK.grafik || {};
  const OL = '#1b1b22';

  function krachkobold() {
    const haut = '#6fae3a', hell = '#a7d36a', dunkel = '#4f8a26';
    let s = '';
    s += `<ellipse cx="0" cy="0" rx="78" ry="10" fill="#000" opacity=".3"/>`;
    s += `<g class="huepf">`;
    // Beine und Füße
    s += `<path class="o" d="M-30,-40 L-34,-12 L-58,-4 L-58,4 L-20,4 L-16,-40 Z" fill="${dunkel}"/>`;
    s += `<path class="o" d="M30,-40 L34,-12 L58,-4 L58,4 L20,4 L16,-40 Z" fill="${dunkel}"/>`;
    // Bauch
    s += `<ellipse class="o" cx="0" cy="-82" rx="56" ry="50" fill="${haut}"/>`;
    s += `<ellipse cx="6" cy="-74" rx="36" ry="34" fill="${hell}"/>`;
    s += `<path d="M-48,-108 Q-56,-80 -44,-50 Q-52,-80 -40,-110 Z" fill="${dunkel}"/>`;
    // zerrissene Weste
    s += `<path class="o" d="M-50,-112 L-34,-128 L-20,-80 L-30,-60 L-44,-64 Z" fill="#7a4a2a"/><path class="o" d="M50,-112 L34,-128 L20,-80 L30,-60 L44,-64 Z" fill="#6b3e22"/>`;
    s += `<path class="o" d="M-12,-54 Q0,-48 12,-54" fill="none"/>`;
    // Arme mit Becken
    s += `<g class="becken-l"><path d="M-46,-110 Q-80,-120 -92,-158" fill="none" stroke="${OL}" stroke-width="20" stroke-linecap="round"/><path d="M-46,-110 Q-80,-120 -92,-158" fill="none" stroke="${haut}" stroke-width="14" stroke-linecap="round"/>`;
    s += `<g transform="translate(-96,-170) rotate(-24)"><ellipse class="o" cx="0" cy="0" rx="30" ry="9" fill="#e0b23c"/><ellipse cx="-6" cy="-2" rx="14" ry="3" fill="#f7dc7f"/><circle class="o" cx="0" cy="0" r="5" fill="#b38a1c"/></g>`;
    s += `<circle class="o" cx="-92" cy="-160" r="9" fill="${haut}"/></g>`;
    s += `<g class="becken-r"><path d="M46,-110 Q80,-120 92,-158" fill="none" stroke="${OL}" stroke-width="20" stroke-linecap="round"/><path d="M46,-110 Q80,-120 92,-158" fill="none" stroke="${haut}" stroke-width="14" stroke-linecap="round"/>`;
    s += `<g transform="translate(96,-170) rotate(24)"><ellipse class="o" cx="0" cy="0" rx="30" ry="9" fill="#e0b23c"/><ellipse cx="6" cy="-2" rx="14" ry="3" fill="#f7dc7f"/><circle class="o" cx="0" cy="0" r="5" fill="#b38a1c"/></g>`;
    s += `<circle class="o" cx="92" cy="-160" r="9" fill="${haut}"/></g>`;
    // Kopf mit Riesenohren
    s += `<g class="ohren"><path class="o" d="M-36,-182 L-104,-214 L-44,-150 Z" fill="${haut}"/><path d="M-44,-176 L-88,-204 L-48,-160 Z" fill="#e88a9a"/>`;
    s += `<path class="o" d="M36,-182 L104,-214 L44,-150 Z" fill="${haut}"/><path d="M44,-176 L88,-204 L48,-160 Z" fill="#e88a9a"/></g>`;
    s += `<ellipse class="o" cx="0" cy="-168" rx="46" ry="40" fill="${haut}"/>`;
    s += `<path d="M-30,-198 Q-46,-170 -30,-136 Q-44,-170 -24,-200 Z" fill="${dunkel}"/>`;
    s += `<path class="o" d="M-8,-206 Q-4,-226 6,-214 Q10,-232 18,-210 Q12,-206 -8,-206 Z" fill="#2b2b2b"/>`;
    // Augen
    s += `<ellipse class="o" cx="-18" cy="-180" rx="11" ry="9" fill="#ffe14a"/><ellipse class="o" cx="18" cy="-180" rx="11" ry="9" fill="#ffe14a"/>`;
    s += `<circle cx="-15" cy="-178" r="4" fill="#c0281e"/><circle cx="15" cy="-178" r="4" fill="#c0281e"/>`;
    s += `<path d="M-32,-198 L-6,-188 M32,-198 L6,-188" stroke="${OL}" stroke-width="6" stroke-linecap="round"/>`;
    // Knollennase
    s += `<ellipse class="o" cx="0" cy="-164" rx="10" ry="8" fill="${dunkel}"/>`;
    // aufgerissenes Maul
    s += `<g class="maul"><path class="o" d="M-26,-150 Q0,-160 26,-150 Q22,-118 0,-114 Q-22,-118 -26,-150 Z" fill="#6a1c1c"/>`;
    s += `<path d="M-20,-150 L-15,-140 L-10,-152 M10,-152 L15,-140 L20,-150" fill="#fff" stroke="${OL}" stroke-width="1.5"/>`;
    s += `<ellipse cx="2" cy="-122" rx="12" ry="6" fill="#e05a6a"/></g>`;
    s += `</g>`;
    // Schallwellen
    s += `<g class="schall" fill="none" stroke="#fff4b0" stroke-width="5" stroke-linecap="round">`;
    s += `<path d="M44,-150 Q54,-136 44,-122"/><path d="M58,-160 Q74,-136 58,-112" style="animation-delay:.25s"/><path d="M72,-170 Q94,-136 72,-102" style="animation-delay:.5s"/>`;
    s += `<path d="M-44,-150 Q-54,-136 -44,-122"/><path d="M-58,-160 Q-74,-136 -58,-112" style="animation-delay:.25s"/></g>`;
    s += `<g class="blitze" fill="#ffe14a" stroke="${OL}" stroke-width="2"><path d="M-130,-200 L-118,-196 L-124,-186 L-110,-184"/><path d="M120,-206 L132,-200 L124,-192 L138,-188"/></g>`;
    return s;
  }

  function bruellgrimm() {
    const m = '#8a8378', d = '#665f56', l = '#aca596', moos = '#6f8f3a', glut = '#ff8a2e';
    let s = '';
    s += `<ellipse cx="0" cy="0" rx="110" ry="11" fill="#000" opacity=".32"/>`;
    s += `<g class="huepf">`;
    // Beine wie Felssäulen
    s += `<path class="o" d="M-52,-62 L-56,-18 L-72,-12 L-72,2 L-24,2 L-26,-18 L-20,-62 Z" fill="${d}"/>`;
    s += `<path class="o" d="M20,-62 L26,-18 L24,2 L72,2 L72,-12 L56,-18 L52,-62 Z" fill="${m}"/>`;
    s += `<path d="M-70,-4 L-26,-4 M26,-4 L70,-4" stroke="${OL}" stroke-width="2" opacity=".5"/>`;
    // linker Arm hängt, Faust am Boden
    s += `<path class="o" d="M-54,-172 L-94,-160 L-114,-110 L-120,-76 L-90,-74 L-84,-106 L-64,-138 Z" fill="${d}"/>`;
    s += `<path class="o" d="M-130,-82 L-92,-88 L-80,-62 L-90,-34 L-126,-36 L-138,-58 Z" fill="${m}"/>`;
    s += `<path d="M-126,-64 L-96,-66 M-124,-50 L-94,-52" stroke="${d}" stroke-width="3" stroke-linecap="round"/>`;
    // Rumpf: ein gewaltiger Felsbrocken
    s += `<path class="o" d="M-64,-56 L-76,-122 L-58,-170 L-20,-184 L24,-186 L62,-172 L78,-124 L66,-56 Z" fill="${m}"/>`;
    s += `<path d="M-64,-56 L-76,-122 L-58,-170 L-40,-176 L-50,-122 L-42,-58 Z" fill="${d}"/>`;
    s += `<path d="M24,-186 L62,-172 L72,-142 L40,-152 Z" fill="${l}"/>`;
    s += `<path d="M-6,-150 L2,-132 L-8,-114 L0,-96 M34,-122 L48,-106 L42,-86" fill="none" stroke="${d}" stroke-width="3" stroke-linecap="round"/>`;
    s += `<path class="rune" d="M-22,-112 L-10,-98 L-18,-82 L-6,-66 M22,-150 L30,-136 L24,-124" fill="none" stroke="${glut}" stroke-width="3.5" stroke-linecap="round"/>`;
    s += `<path class="o" d="M-58,-170 Q-46,-182 -26,-182 Q-30,-170 -42,-168 Q-50,-160 -58,-170 Z" fill="${moos}" style="stroke-width:2"/>`;
    s += `<path class="o" d="M40,-180 Q56,-180 64,-170 Q54,-166 46,-170 Z" fill="${moos}" style="stroke-width:2"/>`;
    // rechter Arm mit erhobener Faust
    s += `<g class="faust"><path class="o" d="M54,-180 L100,-170 L122,-192 L106,-206 L92,-184 L62,-150 Z" fill="${m}"/>`;
    s += `<path class="o" d="M96,-208 L122,-222 L138,-204 L132,-182 L108,-178 L94,-192 Z" fill="${l}"/>`;
    s += `<path d="M104,-200 L126,-210 M108,-190 L130,-196" stroke="${d}" stroke-width="3" stroke-linecap="round"/></g>`;
    // Kopf zwischen den Schultern
    s += `<path class="o" d="M-38,-160 L-44,-198 L-24,-224 L14,-228 L40,-208 L42,-168 L20,-150 L-20,-150 Z" fill="${m}"/>`;
    s += `<path d="M-38,-160 L-44,-198 L-24,-224 L-14,-222 L-28,-196 L-24,-156 Z" fill="${d}"/>`;
    s += `<path class="o" d="M-24,-224 L-14,-236 L0,-228 L10,-240 L18,-226 Z" fill="${moos}" style="stroke-width:2"/>`;
    // glühende Augen unter dem schweren Brauenwulst
    s += `<g class="rune"><circle cx="-16" cy="-182" r="12" fill="#ffb02e" opacity=".5"/><circle cx="18" cy="-184" r="12" fill="#ffb02e" opacity=".5"/></g>`;
    s += `<ellipse class="o" cx="-16" cy="-182" rx="7.5" ry="5" fill="#ffe14a" style="stroke-width:2"/><ellipse class="o" cx="18" cy="-184" rx="7.5" ry="5" fill="#ffe14a" style="stroke-width:2"/><circle cx="-14" cy="-182" r="2.2" fill="#c0281e"/><circle cx="16" cy="-184" r="2.2" fill="#c0281e"/>`;
    s += `<path class="o" d="M-38,-206 L-6,-197 L4,-199 L38,-212 L37,-200 L4,-190 L-6,-190 L-36,-195 Z" fill="${d}"/>`;
    // brüllendes Maul
    s += `<g class="maul"><path class="o" d="M-26,-174 Q0,-180 26,-176 L22,-148 Q0,-136 -22,-148 Z" fill="#3a1a12"/>`;
    s += `<ellipse class="rune" cx="0" cy="-154" rx="13" ry="6" fill="${glut}" opacity=".85"/>`;
    s += `<path d="M-19,-174 L-14,-164 L-9,-175 Z M9,-176 L14,-166 L19,-176 Z M-12,-142 L-8,-150 L-4,-141 Z M6,-141 L10,-150 L14,-142 Z" fill="#d8d2c4" stroke="${OL}" stroke-width="1.5" stroke-linejoin="round"/></g>`;
    s += `</g>`;
    // Gebrüll: Druckwellen und fliegende Steinchen
    s += `<g class="schall" fill="none" stroke="#ffe8b0" stroke-width="5" stroke-linecap="round">`;
    s += `<path d="M-34,-178 Q-48,-160 -34,-142"/><path d="M-50,-190 Q-70,-160 -50,-130" style="animation-delay:.25s"/><path d="M-66,-202 Q-94,-160 -66,-118" style="animation-delay:.5s"/></g>`;
    s += `<g class="steine" fill="${l}" stroke="${OL}" stroke-width="2" stroke-linejoin="round">`;
    s += `<path d="M-60,-150 l7,-3 l3,6 l-7,4 Z"/><path d="M-80,-176 l6,-4 l4,6 l-6,3 Z" style="animation-delay:.4s"/><path d="M-70,-132 l5,-2 l2,5 l-5,2 Z" style="animation-delay:.8s"/></g>`;
    return s;
  }

  function schattenritter() {
    const st = '#3a3d4e', sth = '#575c74', std = '#26283a', glut = '#b48cff', um = '#2a2140';
    const seite = (m) => `<g transform="scale(${m},1)">` +
      // Bein
      `<path class="o" d="M-34,-82 L-36,-16 L-54,-8 L-54,2 L-14,2 L-12,-82 Z" fill="${m < 0 ? std : st}"/>` +
      `<path class="o" d="M-38,-58 L-12,-58 L-12,-44 L-38,-44 Z" fill="${sth}" style="stroke-width:2.5"/>` +
      // Schulterpanzer mit Dorn
      `<path class="o" d="M-72,-170 L-84,-198 L-60,-176 Z" fill="${std}"/>` +
      `<path class="o" d="M-44,-180 L-82,-172 L-92,-144 L-62,-136 L-42,-150 Z" fill="${st}"/>` +
      `<path d="M-80,-160 L-60,-152 M-84,-150 L-62,-144" stroke="${sth}" stroke-width="3" stroke-linecap="round"/>` +
      // Arm zum Schwertgriff
      `<path class="o" d="M-78,-142 L-58,-136 L-50,-110 L-66,-104 Z" fill="${std}"/>` +
      `<path class="o" d="M-66,-108 L-50,-112 L-14,-134 L-16,-118 Z" fill="${st}"/>` +
      // Horn am Helm
      `<path class="o" d="M-22,-224 Q-44,-226 -50,-248 Q-34,-238 -18,-236 Z" fill="#d8d0c0"/>` +
      `</g>`;
    let s = '';
    s += `<ellipse cx="0" cy="0" rx="96" ry="11" fill="#000" opacity=".35"/>`;
    s += `<g class="schatten" fill="${um}" opacity=".55"><ellipse cx="-70" cy="-6" rx="26" ry="9"/><ellipse cx="66" cy="-4" rx="30" ry="9" style="animation-delay:.8s"/><ellipse cx="0" cy="-2" rx="34" ry="8" style="animation-delay:1.6s"/></g>`;
    s += `<g class="huepf">`;
    // zerfetzter Umhang
    s += `<g class="umhang-b"><path class="o" d="M-46,-174 L46,-174 L74,-22 L60,-6 L46,-24 L32,-4 L16,-22 L0,-4 L-16,-22 L-32,-4 L-46,-24 L-60,-6 L-74,-22 Z" fill="${um}"/>`;
    s += `<path d="M-30,-160 L-50,-30 M30,-160 L52,-30" stroke="#3d3160" stroke-width="5" stroke-linecap="round"/></g>`;
    s += seite(1) + seite(-1);
    // Rumpf
    s += `<path class="o" d="M-48,-102 L48,-102 L54,-70 L-54,-70 Z" fill="${std}"/>`;
    s += `<path d="M-18,-102 L-20,-70 M18,-102 L20,-70" stroke="${OL}" stroke-width="2.5"/>`;
    s += `<path class="o" d="M-48,-178 L48,-178 L42,-122 L28,-100 L-28,-100 L-42,-122 Z" fill="${st}"/>`;
    s += `<path d="M-48,-178 L-8,-178 L-14,-100 L-28,-100 L-42,-122 Z" fill="${std}"/>`;
    s += `<path d="M24,-170 L40,-170 L36,-136 Z" fill="${sth}"/>`;
    s += `<g class="rune"><path d="M-14,-150 Q0,-164 14,-150 Q0,-136 -14,-150 Z" fill="${glut}" opacity=".35"/><circle cx="0" cy="-150" r="5" fill="${glut}"/></g>`;
    s += `<path class="o" d="M-14,-150 Q0,-164 14,-150 Q0,-136 -14,-150 Z" fill="none" style="stroke-width:2.5"/>`;
    // Schwert, Spitze im Boden
    s += `<path class="o" d="M-7,-110 L7,-110 L7,-14 L0,2 L-7,-14 Z" fill="#4b4f66"/>`;
    s += `<path class="rune" d="M0,-106 L0,-14" stroke="${glut}" stroke-width="3" stroke-linecap="round"/>`;
    s += `<path class="o" d="M-34,-120 L34,-120 L28,-108 L-28,-108 Z" fill="${std}"/>`;
    s += `<rect class="o" x="-16" y="-146" width="32" height="22" rx="6" fill="${st}"/>`;
    s += `<path d="M-8,-146 L-8,-124 M0,-146 L0,-124 M8,-146 L8,-124" stroke="${OL}" stroke-width="2"/>`;
    s += `<circle class="o" cx="0" cy="-152" r="7" fill="${std}"/>`;
    // Topfhelm mit Sehschlitz
    s += `<path class="o" d="M-26,-176 L-30,-214 L-18,-236 L18,-236 L30,-214 L26,-176 Z" fill="${st}"/>`;
    s += `<path d="M-26,-176 L-30,-214 L-18,-236 L-4,-236 L-12,-214 L-10,-176 Z" fill="${std}"/>`;
    s += `<path d="M0,-236 L0,-212 M0,-196 L0,-178" stroke="${OL}" stroke-width="2.5"/>`;
    s += `<path class="o" d="M-25,-211 L25,-211 L23,-198 L-23,-198 Z" fill="#0d0b16" style="stroke-width:2.5"/>`;
    s += `<g class="rune"><ellipse cx="-11" cy="-204" rx="10" ry="6" fill="${glut}" opacity=".5"/><ellipse cx="11" cy="-204" rx="10" ry="6" fill="${glut}" opacity=".5"/></g>`;
    s += `<path d="M-18,-207 L-5,-203 L-17,-201 Z M18,-207 L5,-203 L17,-201 Z" fill="#efe4ff"/>`;
    s += `<path d="M-16,-188 L-16,-180 M-8,-188 L-8,-180 M8,-188 L8,-180 M16,-188 L16,-180" stroke="${OL}" stroke-width="2.5" stroke-linecap="round"/>`;
    s += `</g>`;
    return s;
  }

  function zwietracht() {
    const rot = '#d0553a', rotD = '#9e3a26', blau = '#3d7fc4', blauD = '#2a5a94', bauch = '#f0d38a';
    // eine Hälfte des Drachen; m = Spiegelung, f/d = Farben
    const haelfte = (m, f, d) => `<g transform="scale(${m},1)">` +
      // Flügel
      `<path class="o" d="M-28,-134 L-104,-206 L-112,-160 L-140,-138 L-112,-124 L-126,-96 L-62,-104 Z" fill="${d}"/>` +
      `<path d="M-104,-200 L-70,-112 M-112,-156 L-66,-108 M-132,-136 L-64,-106" stroke="${OL}" stroke-width="2" opacity=".55"/>` +
      // Hinterbein
      `<path class="o" d="M-56,-26 Q-84,-70 -50,-96 L-28,-60 L-24,0 L-70,0 Q-76,-12 -56,-26 Z" fill="${f}"/>` +
      `<path d="M-68,0 L-64,-8 L-60,0 M-56,0 L-52,-8 L-48,0 M-44,0 L-40,-8 L-36,0" fill="#fff" stroke="${OL}" stroke-width="1.5"/>` +
      // Körperhälfte
      `<path class="o" d="M0,-152 Q-50,-144 -60,-92 Q-66,-40 -30,-8 L0,-8 Z" fill="${f}"/>` +
      `<path d="M-42,-130 L-52,-136 L-46,-120 Z M-54,-100 L-66,-104 L-58,-88 Z" fill="${d}" stroke="${OL}" stroke-width="1.5"/>` +
      // Hals
      `<path class="o" d="M-34,-136 Q-64,-160 -66,-196 L-44,-202 Q-42,-170 -6,-146 Z" fill="${f}"/>` +
      `<path d="M-52,-190 L-60,-196 M-48,-172 L-58,-176 M-38,-156 L-48,-158" stroke="${d}" stroke-width="3" stroke-linecap="round"/>` +
      // Kopf, schaut zur Mitte und zankt
      `<g class="zank" style="animation-delay:${m < 0 ? '.7s' : '0s'}">` +
      `<path class="o" d="M-70,-222 L-94,-244 L-80,-220 Z" fill="#e8dcc0"/><path class="o" d="M-56,-226 L-70,-248 L-48,-228 Z" fill="#e8dcc0"/>` +
      `<path class="o" d="M-44,-214 L-14,-208 L-18,-196 L-44,-200 Z" fill="#3a1a12"/>` +
      `<ellipse class="o" cx="-60" cy="-208" rx="22" ry="18" fill="${f}"/>` +
      `<path class="o" d="M-50,-224 L-12,-216 L-14,-208 L-46,-208 Z" fill="${f}"/>` +
      `<path class="o" d="M-48,-200 L-20,-198 L-24,-190 L-50,-192 Z" fill="${f}"/>` +
      `<path d="M-20,-208 L-23,-202 L-26,-208 Z M-30,-208 L-33,-202 L-36,-208 Z" fill="#fff" stroke="${OL}" stroke-width="1.2"/>` +
      `<circle cx="-16" cy="-216" r="1.8" fill="${OL}"/>` +
      `<ellipse class="o" cx="-58" cy="-214" rx="7" ry="6" fill="#fff6b0" style="stroke-width:2"/><circle cx="-55" cy="-214" r="3" fill="${OL}"/>` +
      `<path d="M-70,-224 L-48,-218" stroke="${OL}" stroke-width="4" stroke-linecap="round"/>` +
      `</g></g>`;
    let s = '';
    s += `<ellipse cx="0" cy="0" rx="120" ry="11" fill="#000" opacity=".3"/>`;
    s += `<g class="huepf">`;
    // Schwanz
    s += `<path class="o" d="M40,-24 Q112,-6 124,-58 Q128,-84 112,-96 Q118,-66 98,-50 Q72,-34 34,-46 Z" fill="${blau}"/>`;
    s += `<path class="o" d="M110,-96 L124,-112 L120,-88 Z" fill="${blauD}"/>`;
    s += haelfte(1, rot, rotD) + haelfte(-1, blau, blauD);
    // Bauch
    s += `<path class="o" d="M0,-134 Q-30,-124 -30,-72 Q-28,-26 0,-12 Q28,-26 30,-72 Q30,-124 0,-134 Z" fill="${bauch}"/>`;
    s += `<path d="M-26,-108 Q0,-100 26,-108 M-29,-84 Q0,-76 29,-84 M-28,-60 Q0,-52 28,-60 M-22,-36 Q0,-30 22,-36" fill="none" stroke="#c9a65a" stroke-width="2.5"/>`;
    // Vorderpfoten, zu Fäusten geballt
    s += `<circle class="o" cx="-30" cy="-60" r="11" fill="${rot}"/><circle class="o" cx="30" cy="-60" r="11" fill="${blau}"/>`;
    // Streit zwischen den Köpfen
    s += `<g class="blitze"><path class="o" d="M-4,-240 L6,-226 L-2,-224 L6,-208 L-10,-226 L-2,-228 Z" fill="#ffcf3a" style="stroke-width:2"/></g>`;
    s += `<g class="schall" fill="none" stroke="#fff3c4" stroke-width="3.5" stroke-linecap="round"><path d="M-10,-196 Q0,-190 10,-196"/><path d="M-12,-186 Q0,-178 12,-186" style="animation-delay:.4s"/></g>`;
    s += `</g>`;
    return s;
  }

  HK.grafik.bossListe = { bruellgrimm, schattenritter, zwietracht };

  HK.grafik.boss = function (key, klasse) {
    const f = HK.grafik.bossListe[key] || bruellgrimm;
    return `<svg class="boss-svg ${klasse || ''}" viewBox="-150 -250 300 262" xmlns="http://www.w3.org/2000/svg">${f()}</svg>`;
  };
})();
