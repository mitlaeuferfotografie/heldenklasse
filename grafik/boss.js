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

  HK.grafik.bossListe = { bruellgrimm }; // krachkobold bleibt als Vorlage in der Datei

  HK.grafik.boss = function (key, klasse) {
    const f = HK.grafik.bossListe[key] || bruellgrimm;
    return `<svg class="boss-svg ${klasse || ''}" viewBox="-150 -250 300 262" xmlns="http://www.w3.org/2000/svg">${f()}</svg>`;
  };
})();
