function svgBox(inner, view) {
  return '<svg viewBox="' + (view || '0 0 180 130') + '" class="case-svg">' + inner + '</svg>';
}

function getCaseSVG(t) {
  var defs = '<defs>' +
    '<linearGradient id="gMetal" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#e5e7eb"/><stop offset="100%" stop-color="#6b7280"/></linearGradient>' +
    '<linearGradient id="gGold" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#fde047"/><stop offset="100%" stop-color="#b45309"/></linearGradient>' +
    '<linearGradient id="gGlow" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#ffffff" stop-opacity="0.9"/><stop offset="100%" stop-color="#fbbf24" stop-opacity="0.2"/></linearGradient>' +
    '</defs>';

  if (t === 'y2021') {
    return svgBox(defs +
      '<rect x="16" y="44" width="16" height="52" rx="6" fill="#991b1b" stroke="#fca5a5" stroke-width="2.5"/>' +
      '<rect x="30" y="32" width="120" height="82" rx="14" fill="#7f1d1d" stroke="#fca5a5" stroke-width="3"/>' +
      '<rect x="36" y="38" width="108" height="70" rx="10" fill="url(#gGlow)" class="inner-glow"/>' +
      '<rect x="30" y="64" width="120" height="50" rx="12" fill="#dc2626" stroke="#fca5a5" stroke-width="3"/>' +
      '<rect x="64" y="82" width="52" height="18" rx="9" fill="#111827" stroke="#fbbf24" stroke-width="2"/>' +
      '<text x="90" y="94" font-size="10" font-weight="900" fill="#fbbf24" text-anchor="middle">2021</text>' +
      '<g class="lid-up">' +
        '<polygon points="68,26 74,10 84,20 90,8 96,20 106,10 112,26" fill="url(#gGold)" stroke="#78350f" stroke-width="2"/>' +
        '<rect x="28" y="26" width="124" height="42" rx="14" fill="#ef4444" stroke="#fca5a5" stroke-width="3"/>' +
        '<rect x="52" y="36" width="76" height="26" rx="13" fill="#38bdf8" stroke="#1e293b" stroke-width="3"/>' +
        '<rect x="62" y="40" width="36" height="7" rx="3.5" fill="#e0f2fe"/>' +
      '</g>'
    );
  }

  if (t === 'brainrot') {
    return svgBox(defs +
      '<g class="arm-left"><rect x="4" y="46" width="26" height="12" rx="6" fill="#b45309" stroke="#451a03" stroke-width="2.5" transform="rotate(-18 18 52)"/><rect x="2" y="14" width="11" height="42" rx="5" fill="#d97706" stroke="#451a03" stroke-width="2.5" transform="rotate(-18 8 35)"/></g>' +
      '<g class="arm-right"><path d="M148 52 Q168 46 172 64 L148 68 Z" fill="#0284c7" stroke="#0c4a6e" stroke-width="2.5"/><rect x="148" y="64" width="28" height="13" rx="6" fill="#38bdf8" stroke="#fff" stroke-width="2"/></g>' +
      '<g class="arm-top"><rect x="122" y="8" width="14" height="24" rx="7" fill="#22c55e" stroke="#14532d" stroke-width="2.5"/><circle cx="119" cy="16" r="5" fill="#22c55e" stroke="#14532d" stroke-width="2"/></g>' +
      '<rect x="26" y="32" width="128" height="82" rx="8" fill="#3b0764" stroke="#e879f9" stroke-width="3"/>' +
      '<rect x="32" y="38" width="116" height="70" rx="5" fill="url(#gGlow)" class="inner-glow"/>' +
      '<rect x="28" y="48" width="42" height="64" fill="#92400e" stroke="#fef08a" stroke-width="2"/>' +
      '<rect x="70" y="48" width="40" height="64" fill="#0284c7" stroke="#fef08a" stroke-width="2"/>' +
      '<rect x="110" y="48" width="42" height="64" fill="#15803d" stroke="#fef08a" stroke-width="2"/>' +
      '<rect x="44" y="70" width="92" height="22" rx="5" fill="#7e22ce" stroke="#fff" stroke-width="2"/>' +
      '<text x="90" y="84" font-size="9.5" font-weight="900" fill="#fde047" text-anchor="middle">COMBINASION</text>' +
      '<g class="lid-up"><rect x="24" y="28" width="132" height="22" rx="6" fill="#a855f7" stroke="#f0abfc" stroke-width="3"/></g>'
    );
  }

  if (t === 'old') {
    return svgBox(defs +
      '<path d="M68 26V15h44v11" fill="none" stroke="url(#gGold)" stroke-width="6" stroke-linecap="round"/>' +
      '<rect x="22" y="26" width="136" height="88" rx="8" fill="#78350f" stroke="#fef08a" stroke-width="3"/>' +
      '<rect x="28" y="32" width="124" height="76" rx="5" fill="url(#gGlow)" class="inner-glow"/>' +
      '<g class="safe-door">' +
        '<rect x="24" y="28" width="132" height="84" rx="7" fill="url(#gGold)" stroke="#78350f" stroke-width="3"/>' +
        '<rect x="36" y="38" width="84" height="44" rx="5" fill="#3b82f6" stroke="#e5e7eb" stroke-width="2.5"/>' +
        '<path d="M37 68 Q60 62 78 68 T119 66 V81 H37 Z" fill="#22c55e"/>' +
        '<ellipse cx="78" cy="58" rx="18" ry="13" fill="#fff" stroke="#111" stroke-width="2"/>' +
        '<path d="M67 54c4-3 8-3 10 0M81 54c4-3 8-3 10 0" fill="none" stroke="#111" stroke-width="2"/>' +
        '<path d="M66 61 Q78 69 90 61 Q78 65 66 61 Z" fill="#111"/>' +
        '<rect x="126" y="42" width="20" height="22" rx="2" fill="#1e3a8a" stroke="#fff" stroke-width="1.5"/>' +
        '<rect x="64" y="88" width="52" height="16" rx="4" fill="#111827" stroke="#fef08a" stroke-width="1.5"/>' +
        '<text x="90" y="99" font-size="9" font-weight="900" fill="#fde047" text-anchor="middle">OLDSCHOOL</text>' +
      '</g>'
    );
  }

  return svgBox(defs +
    '<rect x="24" y="32" width="132" height="82" rx="6" fill="#451a03" stroke="#291303" stroke-width="3"/>' +
    '<rect x="30" y="38" width="120" height="70" rx="4" fill="url(#gGlow)" class="inner-glow"/>' +
    '<rect x="26" y="48" width="128" height="64" rx="4" fill="#7c4418" stroke="#3b1d06" stroke-width="3"/>' +
    '<path d="M28 68h124M28 90h124" stroke="#3b1d06" stroke-width="2.5"/>' +
    '<polygon points="28,56 152,96 152,108 28,68" fill="#9a5b25" stroke="#3b1d06" stroke-width="2.5"/>' +
    '<g class="lid-up">' +
      '<rect x="22" y="28" width="136" height="22" rx="5" fill="#9a5b25" stroke="#3b1d06" stroke-width="3"/>' +
      '<ellipse cx="42" cy="24" rx="10" ry="5" fill="#22c55e" stroke="#14532d" stroke-width="1.5" transform="rotate(-25 42 24)"/>' +
      '<ellipse cx="56" cy="26" rx="9" ry="4.5" fill="#4ade80" stroke="#14532d" stroke-width="1.5" transform="rotate(15 56 26)"/>' +
    '</g>' +
    '<g class="latch-drop">' +
      '<path d="M84 72v-7a6 6 0 0 1 12 0v7" fill="none" stroke="url(#gMetal)" stroke-width="3.5"/>' +
      '<rect x="80" y="72" width="20" height="18" rx="4" fill="url(#gGold)" stroke="#451a03" stroke-width="2.5"/>' +
      '<circle cx="90" cy="80" r="2.5" fill="#451a03"/>' +
    '</g>'
  );
}

function art(c, big) {
  var wrap = document.createElement('div');
  wrap.className = 'art-stage-3d';
  if (big) wrap.id = 'big-stage';

  var flash = document.createElement('div');
  flash.className = 'open-flash';
  wrap.appendChild(flash);

  if (c.img) {
    var dImg = document.createElement('div');
    dImg.className = 'png-case-wrap';
    if (big) dImg.id = 'big-box';

    var glow = document.createElement('div');
    glow.className = 'png-inner-light';
    glow.style.setProperty('--cc', c.c);

    var lid = document.createElement('img');
    lid.className = 'png-case-img png-lid';
    lid.src = c.img;

    var base = document.createElement('img');
    base.className = 'png-case-img png-base';
    base.src = c.img;

    dImg.appendChild(glow);
    dImg.appendChild(base);
    dImg.appendChild(lid);
    wrap.appendChild(dImg);
    return wrap;
  }

  var box = document.createElement('div');
  box.className = 'svg-case-wrap';
  if (big) box.id = 'big-box';
  box.innerHTML = getCaseSVG(c.t);
  wrap.appendChild(box);
  return wrap;
}

