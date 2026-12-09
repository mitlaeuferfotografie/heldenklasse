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

  HK.grafik.bossListe = { krachkobold };

  HK.grafik.boss = function (key, klasse) {
    const f = HK.grafik.bossListe[key] || krachkobold;
    return `<svg class="boss-svg ${klasse || ''}" viewBox="-150 -250 300 262" xmlns="http://www.w3.org/2000/svg">${f()}</svg>`;
  };
})();
