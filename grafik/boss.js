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

  function morwen() {
    const robe = '#2f5560', robeD = '#203d46', haut = '#c8bcd8', gold = '#c9a24a', nebel = '#d6dde6', orb = '#8fe0d0';
    let s = '';
    s += `<ellipse cx="0" cy="0" rx="90" ry="10" fill="#000" opacity=".28"/>`;
    s += `<g class="schatten" fill="${nebel}" opacity=".6"><ellipse cx="-70" cy="-8" rx="34" ry="10"/><ellipse cx="70" cy="-6" rx="36" ry="10" style="animation-delay:.9s"/><ellipse cx="0" cy="-2" rx="44" ry="9" style="animation-delay:1.7s"/></g>`;
    s += `<g class="huepf">`;
    // Stab mit Wirbelkugel
    s += `<path class="o" d="M-78,-176 L-72,-176 L-64,-4 L-70,-4 Z" fill="#6b4a2a"/>`;
    s += `<path class="o" d="M-86,-190 Q-92,-176 -82,-172 L-68,-172 Q-58,-176 -64,-190" fill="none" stroke="#6b4a2a"/>`;
    s += `<g class="rune"><circle cx="-75" cy="-196" r="24" fill="${orb}" opacity=".35"/></g>`;
    s += `<circle class="o" cx="-75" cy="-196" r="15" fill="${orb}"/>`;
    s += `<path class="wirbel" d="M-75,-196 m0,0 a3,3 0 1,1 4,2 a7,7 0 1,1 -10,-6 a11,11 0 1,1 14,12" fill="none" stroke="#2f7f74" stroke-width="2.5" stroke-linecap="round"/>`;
    // Gewand mit Fransensaum
    s += `<path class="o" d="M-22,-150 L22,-150 L62,-14 L48,-4 L34,-14 L18,-2 L0,-12 L-18,-2 L-34,-14 L-48,-4 L-62,-14 Z" fill="${robe}"/>`;
    s += `<path d="M-22,-150 L-6,-150 L-14,-10 L-34,-14 L-48,-4 L-62,-14 Z" fill="${robeD}"/>`;
    s += `<path class="o" d="M-29,-114 L29,-114 L31,-103 L-31,-103 Z" fill="${gold}" style="stroke-width:2.5"/>`;
    s += `<path d="M-6,-100 L0,-86 L6,-100" fill="none" stroke="${gold}" stroke-width="3"/>`;
    // linker Arm hält den Stab
    s += `<path class="o" d="M-20,-146 L-58,-126 L-74,-114 L-64,-98 L-40,-110 L-18,-122 Z" fill="${robeD}"/>`;
    s += `<circle class="o" cx="-70" cy="-108" r="8" fill="${haut}"/>`;
    // rechter Arm zaubert Nebel
    s += `<path class="o" d="M20,-146 L56,-162 L74,-178 L86,-164 L62,-140 L22,-122 Z" fill="${robe}"/>`;
    s += `<path class="o" d="M78,-176 L84,-190 L88,-178 L94,-188 L94,-174 L84,-168 Z" fill="${haut}" style="stroke-width:2.5"/>`;
    s += `<g class="schall" fill="none" stroke="${nebel}" stroke-width="4" stroke-linecap="round">`;
    s += `<path d="M98,-196 q10,-6 16,2 q4,8 -6,10"/><path d="M110,-214 q14,-8 22,4 q4,12 -10,12" style="animation-delay:.4s"/><path d="M118,-170 q12,-4 16,6" style="animation-delay:.8s"/></g>`;
    // Haare
    s += `<path class="o" d="M-16,-180 Q-34,-150 -28,-118 L-16,-130 Q-18,-152 -10,-172 Z" fill="#e8e8f0" style="stroke-width:2.5"/>`;
    s += `<path class="o" d="M16,-180 Q34,-150 28,-118 L16,-130 Q18,-152 10,-172 Z" fill="#e8e8f0" style="stroke-width:2.5"/>`;
    // Gesicht
    s += `<ellipse class="o" cx="0" cy="-166" rx="16" ry="18" fill="${haut}"/>`;
    s += `<path class="o" d="M2,-170 L24,-158 L4,-156 Z" fill="${haut}" style="stroke-width:2.5"/>`;
    s += `<circle cx="18" cy="-160" r="2" fill="#8a7a9c"/>`;
    s += `<g class="rune"><circle cx="-7" cy="-172" r="6" fill="#c08cff" opacity=".45"/><circle cx="8" cy="-172" r="6" fill="#c08cff" opacity=".45"/></g>`;
    s += `<path d="M-11,-173 a4,4 0 1,1 4,4 M4,-173 a4,4 0 1,1 4,4" fill="none" stroke="#5a2a8a" stroke-width="2" stroke-linecap="round"/>`;
    s += `<path d="M-13,-180 L-2,-177 M13,-180 L3,-177" stroke="${OL}" stroke-width="2.5" stroke-linecap="round"/>`;
    s += `<path d="M-8,-153 Q0,-147 9,-154" fill="none" stroke="${OL}" stroke-width="2.5" stroke-linecap="round"/><path d="M2,-151 L3,-147 L5,-151 Z" fill="#fff" stroke="${OL}" stroke-width="1"/>`;
    // Hut mit geknickter Spitze
    s += `<path class="o" d="M-24,-184 L22,-184 L12,-214 L34,-244 L-2,-224 Z" fill="${robe}"/>`;
    s += `<path class="o" d="M-21,-192 L20,-192 L18,-184 L-22,-184 Z" fill="${gold}" style="stroke-width:2.5"/>`;
    s += `<ellipse class="o" cx="0" cy="-182" rx="42" ry="8" fill="${robeD}"/>`;
    s += `</g>`;
    return s;
  }

  function vorax() {
    const haut = '#7a8a2e', hautD = '#5b6a1e', hautH = '#9aab45', bauch = '#e0d68e', gold = '#ffcf3a';
    const muenze = (x, y) => `<ellipse class="o" cx="${x}" cy="${y}" rx="8" ry="5" fill="${gold}" style="stroke-width:2"/>`;
    let s = '';
    s += `<ellipse cx="0" cy="0" rx="132" ry="11" fill="#000" opacity=".3"/>`;
    s += muenze(-128, -6) + muenze(-114, -4) + muenze(-121, -12) + muenze(118, -5) + muenze(132, -8);
    s += `<g class="huepf">`;
    // Hinterbeine
    s += `<path class="o" d="M-70,-26 Q-128,-34 -120,-84 Q-100,-110 -66,-84 Z" fill="${hautD}"/>`;
    s += `<path class="o" d="M70,-26 Q128,-34 120,-84 Q100,-110 66,-84 Z" fill="${hautD}"/>`;
    s += `<path class="o" d="M-124,0 L-112,-14 L-100,-6 L-88,-16 L-76,-4 L-70,2 Z" fill="${haut}"/>`;
    s += `<path class="o" d="M124,0 L112,-14 L100,-6 L88,-16 L76,-4 L70,2 Z" fill="${haut}"/>`;
    // Körper
    s += `<ellipse class="o" cx="0" cy="-78" rx="104" ry="78" fill="${haut}"/>`;
    s += `<path d="M-60,-140 Q-20,-156 30,-150" fill="none" stroke="${hautH}" stroke-width="8" stroke-linecap="round" opacity=".8"/>`;
    s += `<ellipse class="o" cx="0" cy="-46" rx="72" ry="44" fill="${bauch}"/>`;
    s += `<g fill="${hautD}"><circle cx="-80" cy="-100" r="5"/><circle cx="-66" cy="-128" r="4"/><circle cx="84" cy="-96" r="5"/><circle cx="70" cy="-130" r="4"/><circle cx="-92" cy="-70" r="3.5"/><circle cx="94" cy="-66" r="3.5"/></g>`;
    // gieriges Riesenmaul mit Zunge
    s += `<path class="o" d="M-86,-112 Q0,-92 86,-112 Q64,-62 0,-60 Q-64,-62 -86,-112 Z" fill="#6a1e22"/>`;
    s += `<g class="zunge"><path class="o" d="M-12,-74 Q-4,-40 26,-30 Q46,-24 46,-40 Q34,-46 16,-72 Z" fill="#ef8aa0"/></g>`;
    s += muenze(40, -36);
    s += `<path d="M-74,-106 L-68,-96 L-62,-104 M62,-104 L68,-96 L74,-106" fill="#fff" stroke="${OL}" stroke-width="1.5" stroke-linejoin="round"/>`;
    s += `<path d="M-88,-114 Q0,-92 88,-114" fill="none" stroke="${OL}" stroke-width="4" stroke-linecap="round"/>`;
    s += `<path class="tropfen" d="M-56,-74 q-4,10 0,14 q4,-4 0,-14 Z" fill="#bfe8ff" stroke="${OL}" stroke-width="1.5"/>`;
    // Ärmchen umklammern einen Goldsack
    s += `<path class="o" d="M-54,-36 Q-60,-6 -28,-6 L28,-6 Q60,-6 54,-36 Q40,-20 0,-20 Q-40,-20 -54,-36 Z" fill="#b07a3a"/>`;
    s += `<path d="M-14,-20 L-8,-12 L0,-20 L8,-12 L14,-20" fill="none" stroke="${OL}" stroke-width="2"/>`;
    s += muenze(-8, -26) + muenze(10, -28);
    s += `<path class="o" d="M-80,-60 Q-74,-26 -52,-22 L-46,-34 Q-62,-40 -64,-62 Z" fill="${haut}"/>`;
    s += `<path class="o" d="M80,-60 Q74,-26 52,-22 L46,-34 Q62,-40 64,-62 Z" fill="${haut}"/>`;
    // Glubschaugen und schiefe Krone
    s += `<circle class="o" cx="-50" cy="-150" r="24" fill="${haut}"/><circle class="o" cx="50" cy="-150" r="24" fill="${haut}"/>`;
    s += `<circle class="o" cx="-50" cy="-154" r="15" fill="#fff6b0"/><circle class="o" cx="50" cy="-154" r="15" fill="#fff6b0"/>`;
    s += `<ellipse cx="-46" cy="-154" rx="8" ry="4" fill="${OL}"/><ellipse cx="46" cy="-154" rx="8" ry="4" fill="${OL}"/>`;
    s += `<path class="o" d="M-68,-164 Q-50,-176 -32,-162 L-32,-158 Q-50,-168 -68,-158 Z" fill="${hautD}" style="stroke-width:2.5"/>`;
    s += `<path class="o" d="M68,-164 Q50,-176 32,-162 L32,-158 Q50,-168 68,-158 Z" fill="${hautD}" style="stroke-width:2.5"/>`;
    s += `<g transform="rotate(-12 0 -158)"><path class="o" d="M-18,-152 L-20,-176 L-10,-166 L0,-182 L10,-166 L20,-176 L18,-152 Z" fill="${gold}"/>`;
    s += `<circle cx="0" cy="-160" r="3.5" fill="#e0463a" stroke="${OL}" stroke-width="1.5"/></g>`;
    s += `</g>`;
    return s;
  }

  function irrwisch() {
    const t = '#2fb5a8', tD = '#1f8a80', tH = '#7fe0d4', gold = '#ffcf3a', flamme = '#ffb347';
    const licht = (x, y, f, d) => `<circle class="irrlicht" cx="${x}" cy="${y}" r="9" fill="${f}" stroke="#fff" stroke-width="2.5" style="animation-delay:${d}s"/>`;
    let s = '';
    s += `<ellipse cx="0" cy="0" rx="60" ry="8" fill="#000" opacity=".22"/>`;
    s += licht(-112, -196, '#ffe14a', 0) + licht(-92, -118, '#5fd8ff', .5) + licht(-124, -58, '#ff8ad8', 1) + licht(104, -210, '#5fd8ff', .3);
    s += licht(120, -128, '#ffe14a', .8) + licht(98, -58, '#ff8ad8', 1.3) + licht(-62, -24, '#ffe14a', 1.6) + licht(66, -18, '#5fd8ff', .2);
    s += `<g class="huepf"><g transform="translate(0,14) scale(.9)">`;
    // Rauchschweif statt Beinen
    s += `<path class="o" d="M-36,-124 L36,-124 Q42,-90 12,-70 Q-14,-54 6,-36 Q22,-22 10,-8 Q-28,-16 -24,-40 Q-20,-58 -42,-78 Q-54,-98 -36,-124 Z" fill="${t}"/>`;
    s += `<path d="M-24,-112 Q-30,-90 -10,-78 M4,-60 Q-6,-48 4,-38" fill="none" stroke="${tH}" stroke-width="4" stroke-linecap="round"/>`;
    // Oberkörper
    s += `<path class="o" d="M-52,-196 Q0,-208 52,-196 L38,-124 L-38,-124 Z" fill="${t}"/>`;
    s += `<path d="M-52,-196 Q-30,-202 -14,-204 L-18,-124 L-38,-124 Z" fill="${tD}"/>`;
    s += `<path class="o" d="M-40,-134 L40,-134 L38,-120 L-38,-120 Z" fill="${gold}" style="stroke-width:2.5"/>`;
    s += `<circle class="o" cx="0" cy="-127" r="5" fill="#e0463a" style="stroke-width:2"/>`;
    // verschränkte Arme
    s += `<circle class="o" cx="-54" cy="-186" r="16" fill="${t}"/><circle class="o" cx="54" cy="-186" r="16" fill="${t}"/>`;
    s += `<path class="o" d="M64,-182 Q52,-148 -26,-160 L-30,-146 Q50,-128 72,-166 Z" fill="${tD}"/>`;
    s += `<rect class="o" x="-24" y="-162" width="10" height="16" rx="3" fill="${gold}" style="stroke-width:2.5"/>`;
    s += `<path class="o" d="M-64,-182 Q-52,-150 26,-164 L30,-150 Q-50,-132 -72,-166 Z" fill="${t}"/>`;
    s += `<rect class="o" x="14" y="-166" width="10" height="16" rx="3" fill="${gold}" style="stroke-width:2.5"/>`;
    s += `<circle class="o" cx="34" cy="-157" r="7" fill="${t}"/>`;
    // Kopf mit Flammenhaar
    s += `<path class="flamme-b o" d="M-18,-226 Q-30,-252 -8,-242 Q0,-262 8,-242 Q30,-252 18,-226 Z" fill="${flamme}"/>`;
    s += `<path class="o" d="M-20,-214 L-32,-226 L-18,-204 Z M20,-214 L32,-226 L18,-204 Z" fill="${t}" style="stroke-width:2.5"/>`;
    s += `<ellipse class="o" cx="0" cy="-212" rx="20" ry="20" fill="${t}"/>`;
    s += `<g class="rune"><circle cx="-8" cy="-216" r="6" fill="${gold}" opacity=".5"/><circle cx="8" cy="-216" r="6" fill="${gold}" opacity=".5"/></g>`;
    s += `<ellipse cx="-8" cy="-216" rx="3.5" ry="4" fill="#fff6b0"/><ellipse cx="8" cy="-216" rx="3.5" ry="4" fill="#fff6b0"/>`;
    s += `<path d="M-14,-226 L-3,-222 M14,-228 L4,-223" stroke="${OL}" stroke-width="2.5" stroke-linecap="round"/>`;
    s += `<path d="M-9,-204 Q2,-196 11,-206" fill="none" stroke="${OL}" stroke-width="2.5" stroke-linecap="round"/>`;
    s += `<path d="M-2,-191 Q0,-184 4,-191" fill="none" stroke="${OL}" stroke-width="2" stroke-linecap="round"/>`;
    s += `</g></g>`;
    return s;
  }

  HK.grafik.bossListe = { bruellgrimm, schattenritter, zwietracht, morwen, vorax, irrwisch };

  HK.grafik.boss = function (key, klasse) {
    const f = HK.grafik.bossListe[key] || bruellgrimm;
    return `<svg class="boss-svg ${klasse || ''}" viewBox="-150 -250 300 262" xmlns="http://www.w3.org/2000/svg">${f()}</svg>`;
  };
})();
