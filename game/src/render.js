// The painted scene: one SVG, drawn by hand in code.
// One job: turn the state into a picture — sky, sea, cliffs, lighthouse,
// cottage, oak, well, fireflies, Maren and Pip — and keep it moving.

import { COLORS, HOTSPOTS, VIEW } from './config.js';

const SVG_NS = 'http://www.w3.org/2000/svg';

/** Deterministic specks of sky: seeded so the scene never shimmers between loads. */
function stars() {
  let seed = 7;
  const rnd = () => {
    seed = (seed * 16807) % 2147483647;
    return seed / 2147483647;
  };
  let out = '';
  for (let i = 0; i < 46; i += 1) {
    const x = Math.round(rnd() * 1240 + 20);
    const y = Math.round(rnd() * 300 + 12);
    const r = (rnd() * 1.4 + 0.6).toFixed(1);
    const tw = rnd() > 0.6 ? ' class="twinkle"' : '';
    const delay = (rnd() * 3).toFixed(1);
    out += `<circle cx="${x}" cy="${y}" r="${r}" fill="#fff7dd" opacity="0.85"${tw} style="animation-delay:${delay}s"/>`;
  }
  return out;
}

/** The lamp's beam: a cone that sweeps once the lamp is lit. */
function beam() {
  return `<g id="beam" class="beam" opacity="0">
    <polygon points="1080,176 1280,60 1280,300" fill="url(#beamGrad)"/>
    <polygon points="1080,176 920,40 920,320" fill="url(#beamGrad)" opacity="0.55"/>
  </g>`;
}

function lighthouse(state) {
  const doorFill = state.doorOpen ? '#241d33' : '#4a3226';
  const doorPanel = state.doorOpen
    ? `<rect x="1046" y="556" width="66" height="92" rx="6" fill="#241d33"/>
       <rect x="1042" y="556" width="12" height="92" fill="#6b4a34" transform="rotate(-38 1042 556)"/>`
    : `<rect x="1046" y="556" width="66" height="92" rx="6" fill="${doorFill}" stroke="#2e2118" stroke-width="3"/>
       <circle cx="1100" cy="604" r="5" fill="#d8b25c"/>`;
  const lampGlass = state.lampLit ? COLORS.lampGlow : '#20263a';
  const lampGlow = state.lampLit
    ? `<circle id="lamp-halo" cx="1080" cy="176" r="86" fill="url(#lampGlowGrad)"/>`
    : '<circle id="lamp-halo" cx="1080" cy="176" r="86" fill="url(#lampGlowGrad)" opacity="0"/>';
  return `<g id="lighthouse">
    ${lampGlow}
    <path d="M1000 648 L1018 250 L1142 250 L1160 648 Z" fill="${COLORS.lighthouseCream}" stroke="#c9b18a" stroke-width="2"/>
    <path d="M1008 560 L1152 560 L1148 500 L1012 500 Z" fill="${COLORS.lighthouseBand}"/>
    <path d="M1014 420 L1146 420 L1142 360 L1018 360 Z" fill="${COLORS.lighthouseBand}"/>
    <path d="M1020 300 L1140 300 L1138 252 L1022 252 Z" fill="${COLORS.lighthouseBand}"/>
    <rect x="1006" y="238" width="148" height="16" rx="4" fill="#2e2838"/>
    <rect id="lamp-glass" x="1024" y="150" width="112" height="90" rx="8" fill="${lampGlass}" stroke="#2e2838" stroke-width="6"/>
    <line x1="1052" y1="150" x2="1052" y2="240" stroke="#2e2838" stroke-width="4"/>
    <line x1="1080" y1="150" x2="1080" y2="240" stroke="#2e2838" stroke-width="4"/>
    <line x1="1108" y1="150" x2="1108" y2="240" stroke="#2e2838" stroke-width="4"/>
    <path d="M1012 150 L1080 108 L1148 150 Z" fill="${COLORS.lighthouseRoof}"/>
    <circle cx="1080" cy="104" r="6" fill="#d8b25c"/>
    <g id="door-panel">${doorPanel}</g>
    <rect x="1036" y="540" width="88" height="10" rx="5" fill="#3a3348"/>
    ${beam()}
  </g>`;
}

function cottage() {
  return `<g id="cottage">
    <rect x="300" y="452" width="180" height="118" rx="6" fill="${COLORS.cottageWall}" stroke="#b59a6a" stroke-width="2"/>
    <path d="M282 458 L390 372 L498 458 Z" fill="${COLORS.cottageRoof}" stroke="#5d362c" stroke-width="2"/>
    <path d="M300 448 L390 376 L480 448" fill="none" stroke="#8a5a44" stroke-width="3" stroke-dasharray="10 6"/>
    <rect x="452" y="392" width="20" height="52" fill="#8d8578"/>
    <g class="smoke"><circle cx="462" cy="382" r="7" fill="#cfc8bd" opacity="0.55"/><circle cx="470" cy="366" r="9" fill="#cfc8bd" opacity="0.4"/><circle cx="480" cy="348" r="11" fill="#cfc8bd" opacity="0.28"/></g>
    <rect x="322" y="486" width="40" height="44" rx="4" fill="${COLORS.windowGlow}" stroke="#6b4a34" stroke-width="3"/>
    <line x1="342" y1="486" x2="342" y2="530" stroke="#6b4a34" stroke-width="2"/>
    <rect x="418" y="486" width="40" height="44" rx="4" fill="${COLORS.windowGlow}" stroke="#6b4a34" stroke-width="3"/>
    <line x1="438" y1="486" x2="438" y2="530" stroke="#6b4a34" stroke-width="2"/>
    <rect x="366" y="500" width="48" height="70" rx="6" fill="#5d4030" stroke="#3a281c" stroke-width="3"/>
    <circle cx="406" cy="538" r="4" fill="#d8b25c"/>
  </g>`;
}

function oak(state) {
  const hollow = state.hasKey
    ? `<ellipse cx="196" cy="512" rx="16" ry="24" fill="#1c1410"/>`
    : `<ellipse cx="196" cy="512" rx="16" ry="24" fill="#1c1410"/><circle id="oak-glint" cx="196" cy="506" r="5" fill="#e8c25e"><animate attributeName="opacity" values="1;0.35;1" dur="2.2s" repeatCount="indefinite"/></circle>`;
  return `<g id="oak">
    <path d="M168 570 Q160 430 196 330 L214 330 Q222 440 232 570 Z" fill="${COLORS.oakTrunk}"/>
    <path d="M176 470 Q140 430 128 380" fill="none" stroke="${COLORS.oakTrunk}" stroke-width="14" stroke-linecap="round"/>
    <path d="M222 450 Q262 420 276 372" fill="none" stroke="${COLORS.oakTrunk}" stroke-width="12" stroke-linecap="round"/>
    <g fill="${COLORS.oakLeaf}">
      <circle cx="150" cy="330" r="72"/><circle cx="240" cy="300" r="84"/><circle cx="310" cy="350" r="62"/>
      <circle cx="196" cy="262" r="66"/><circle cx="110" cy="392" r="48"/>
    </g>
    <g fill="${COLORS.oakLeafLight}" opacity="0.75">
      <circle cx="180" cy="290" r="34"/><circle cx="262" cy="330" r="28"/><circle cx="128" cy="352" r="24"/>
    </g>
    ${hollow}
  </g>`;
}

function well() {
  return `<g id="well">
    <ellipse cx="585" cy="566" rx="62" ry="12" fill="#00000033"/>
    <path d="M528 470 L642 470 L636 566 L534 566 Z" fill="${COLORS.wellStone}" stroke="#6d6558" stroke-width="2"/>
    <ellipse cx="585" cy="470" rx="57" ry="12" fill="#241d33"/>
    <line x1="536" y1="470" x2="536" y2="392" stroke="#5a4030" stroke-width="8"/>
    <line x1="634" y1="470" x2="634" y2="392" stroke="#5a4030" stroke-width="8"/>
    <path d="M520 398 L650 398 L618 352 L552 352 Z" fill="${COLORS.cottageRoof}"/>
    <line x1="585" y1="398" x2="585" y2="452" stroke="#8a7a63" stroke-width="3"/>
    <rect x="574" y="452" width="22" height="16" rx="3" fill="#6b4a34"/>
  </g>`;
}

function fireflies(state) {
  if (state.hasFireflies) return '<g id="fireflies"></g>';
  const dots = [
    [676, 392, 0], [706, 408, 0.7], [724, 380, 1.3], [690, 430, 0.4],
    [742, 412, 1.8], [668, 424, 2.1], [716, 440, 1.1], [736, 392, 2.6],
  ];
  return `<g id="fireflies">${dots.map(([x, y, d]) =>
    `<g class="firefly" style="animation-delay:${d}s"><circle cx="${x}" cy="${y}" r="9" fill="#ffe9a8" opacity="0.25"/><circle cx="${x}" cy="${y}" r="3.4" fill="#fff3b0"/></g>`).join('')}</g>`;
}

function maren() {
  return `<g id="maren" transform="translate(684 596)">
    <ellipse cx="0" cy="4" rx="26" ry="6" fill="#00000033"/>
    <path d="M-16 0 Q-20 -52 -8 -70 L10 -70 Q20 -52 16 0 Z" fill="#6b4a5e"/>
    <path d="M-8 -70 L10 -70 L16 -52 L-16 -52 Z" fill="#8a6b7a"/>
    <circle cx="1" cy="-82" r="13" fill="#e8c9a8"/>
    <circle cx="-8" cy="-92" r="7" fill="#d8d2c8"/><circle cx="10" cy="-92" r="7" fill="#d8d2c8"/>
    <path d="M-12 -86 Q1 -98 14 -86" fill="none" stroke="#d8d2c8" stroke-width="5" stroke-linecap="round"/>
    <line x1="18" y1="-58" x2="30" y2="2" stroke="#5a4030" stroke-width="4" stroke-linecap="round"/>
  </g>`;
}

function pipFigure() {
  return `<g id="pip">
    <ellipse cx="0" cy="4" rx="20" ry="5" fill="#00000044"/>
    <g class="pip-bob">
      <g class="pip-legs">
        <rect class="leg-a" x="-9" y="-16" width="7" height="18" rx="3" fill="#3a3348"/>
        <rect class="leg-b" x="3" y="-16" width="7" height="18" rx="3" fill="#2e2838"/>
      </g>
      <path d="M-14 2 Q-18 -34 -6 -44 L6 -44 Q18 -34 14 2 Z" fill="#b8573f"/>
      <path d="M-14 2 Q-18 -34 -6 -44 L6 -44 Q18 -34 14 2 Z" fill="none" stroke="#8a3d2c" stroke-width="2"/>
      <circle cx="0" cy="-54" r="11" fill="#f0c9a0"/>
      <path d="M-11 -56 Q0 -70 11 -56 L11 -60 Q0 -72 -11 -60 Z" fill="#5a4030"/>
      <ellipse cx="0" cy="-64" rx="16" ry="4" fill="#4a3226"/>
      <path class="scarf" d="M-8 -44 Q0 -40 10 -45 L16 -38 Q4 -32 -10 -36 Z" fill="#e8b13c"/>
      <g class="pip-arm">
        <line x1="10" y1="-38" x2="24" y2="-26" stroke="#b8573f" stroke-width="6" stroke-linecap="round"/>
        <rect x="20" y="-28" width="10" height="14" rx="3" fill="#3a3348"/>
        <rect x="22" y="-25" width="6" height="8" fill="${COLORS.lampGlow}"/>
      </g>
    </g>
  </g>`;
}

function hotspotsLayer() {
  return `<g id="hotspots">${Object.entries(HOTSPOTS).map(([id, h]) =>
    `<g class="hotspot" data-id="${id}">
      <rect class="halo" x="${h.x}" y="${h.y}" width="${h.w}" height="${h.h}" rx="18"/>
      <rect class="hit" x="${h.x}" y="${h.y}" width="${h.w}" height="${h.h}"/>
    </g>`).join('')}</g>`;
}

/** Build the whole scene once. Dynamic bits are updated by updateScene. */
export function buildScene(state) {
  const svg = document.createElementNS(SVG_NS, 'svg');
  svg.setAttribute('viewBox', `0 0 ${VIEW.width} ${VIEW.height}`);
  svg.setAttribute('id', 'scene-svg');
  svg.setAttribute('role', 'img');
  svg.setAttribute('aria-label', 'Wren Hollow at dusk: a lighthouse, a cottage, an old oak and a stone well');
  svg.innerHTML = `
  <defs>
    <linearGradient id="skyGrad" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="${COLORS.skyTop}"/><stop offset="0.55" stop-color="${COLORS.skyMid}"/><stop offset="1" stop-color="${COLORS.skyLow}"/>
    </linearGradient>
    <linearGradient id="seaGrad" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#3a5a7d"/><stop offset="1" stop-color="${COLORS.seaDeep}"/>
    </linearGradient>
    <linearGradient id="groundGrad" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="${COLORS.grass}"/><stop offset="1" stop-color="${COLORS.grassDark}"/>
    </linearGradient>
    <linearGradient id="beamGrad" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#ffe9a8" stop-opacity="0.85"/><stop offset="1" stop-color="#ffe9a8" stop-opacity="0"/>
    </linearGradient>
    <radialGradient id="lampGlowGrad" cx="0.5" cy="0.5" r="0.5">
      <stop offset="0" stop-color="#ffe9a8" stop-opacity="0.9"/><stop offset="1" stop-color="#ffe9a8" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="vignette" cx="0.5" cy="0.46" r="0.75">
      <stop offset="0.62" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#0d0a1a" stop-opacity="0.5"/>
    </radialGradient>
  </defs>
  <rect width="1280" height="470" fill="url(#skyGrad)"/>
  ${stars()}
  <circle cx="1052" cy="92" r="34" fill="#f5ead0"/>
  <circle cx="1040" cy="84" r="7" fill="#e2d3ae" opacity="0.7"/><circle cx="1064" cy="102" r="5" fill="#e2d3ae" opacity="0.6"/>
  <circle cx="1052" cy="92" r="52" fill="#f5ead0" opacity="0.14"/>
  <path d="M0 470 Q320 420 640 458 T1280 440 L1280 470 Z" fill="#3a3a55"/>
  <rect y="458" width="1280" height="110" fill="url(#seaGrad)"/>
  <g stroke="${COLORS.seaGlint}" stroke-width="2" opacity="0.5" stroke-linecap="round">
    <line x1="120" y1="490" x2="210" y2="490"/><line x1="700" y1="512" x2="820" y2="512"/>
    <line x1="420" y1="534" x2="500" y2="534"/><line x1="980" y1="496" x2="1080" y2="496"/>
  </g>
  <path d="M0 568 Q260 520 560 556 T1280 540 L1280 720 L0 720 Z" fill="url(#groundGrad)"/>
  <path d="M980 568 L1280 520 L1280 720 L980 720 Z" fill="${COLORS.cliff}" opacity="0.9"/>
  <path d="M980 568 L1280 520 L1280 560 L980 600 Z" fill="${COLORS.cliffDark}"/>
  <path d="M620 720 Q660 600 760 580 Q900 560 1000 640 L1080 720 Z" fill="${COLORS.path}" stroke="${COLORS.pathEdge}" stroke-width="2"/>
  <path d="M380 720 Q400 640 420 600 L480 600 Q460 660 470 720 Z" fill="${COLORS.path}" stroke="${COLORS.pathEdge}" stroke-width="2"/>
  <g fill="#6d5f4c" opacity="0.6">
    <ellipse cx="700" cy="690" rx="16" ry="5"/><ellipse cx="780" cy="650" rx="13" ry="4"/><ellipse cx="880" cy="620" rx="12" ry="4"/>
  </g>
  ${cottage()}
  ${oak(state)}
  ${well()}
  ${fireflies(state)}
  <g id="lamps">
    <g transform="translate(500 640)"><rect x="-3" y="-72" width="6" height="72" fill="#2e2838"/><rect x="-11" y="-88" width="22" height="18" rx="4" fill="#3a3348"/><rect x="-8" y="-85" width="16" height="12" fill="${COLORS.windowGlow}"/><circle cx="0" cy="-79" r="26" fill="#ffd489" opacity="0.16"/></g>
    <g transform="translate(940 648)"><rect x="-3" y="-72" width="6" height="72" fill="#2e2838"/><rect x="-11" y="-88" width="22" height="18" rx="4" fill="#3a3348"/><rect x="-8" y="-85" width="16" height="12" fill="${COLORS.windowGlow}"/><circle cx="0" cy="-79" r="26" fill="#ffd489" opacity="0.16"/></g>
  </g>
  ${maren()}
  ${lighthouse(state)}
  ${pipFigure()}
  ${hotspotsLayer()}
  <rect width="1280" height="720" fill="url(#vignette)" pointer-events="none"/>
  `;
  return svg;
}

/** Move Pip, flip him, and switch the lamp, beam, door and fireflies. */
export function updateScene(svg, state, now) {
  const pip = svg.querySelector('#pip');
  if (pip) {
    const bob = state.pip.walking ? Math.sin(now / 90) * 2 : 0;
    pip.setAttribute('transform', `translate(${state.pip.x} ${state.pip.y + bob}) scale(${state.pip.facing} 1)`);
    pip.classList.toggle('walking', state.pip.walking);
  }
  const beamEl = svg.querySelector('#beam');
  if (beamEl) beamEl.setAttribute('opacity', state.lampLit ? '1' : '0');
  svg.classList.toggle('lit', state.lampLit);
  const glass = svg.querySelector('#lamp-glass');
  if (glass) glass.setAttribute('fill', state.lampLit ? COLORS.lampGlow : '#20263a');
  const halo = svg.querySelector('#lamp-halo');
  if (halo) halo.setAttribute('opacity', state.lampLit ? '1' : '0');
  const door = svg.querySelector('#door-panel');
  if (door) {
    const open = `<rect x="1046" y="556" width="66" height="92" rx="6" fill="#241d33"/><rect x="1042" y="556" width="12" height="92" fill="#6b4a34" transform="rotate(-38 1042 556)"/>`;
    const closed = `<rect x="1046" y="556" width="66" height="92" rx="6" fill="#4a3226" stroke="#2e2118" stroke-width="3"/><circle cx="1100" cy="604" r="5" fill="#d8b25c"/>`;
    const want = state.doorOpen ? open : closed;
    if (door.dataset.open !== String(state.doorOpen)) {
      door.innerHTML = want;
      door.dataset.open = String(state.doorOpen);
    }
  }
  const glint = svg.querySelector('#oak-glint');
  if (glint) glint.setAttribute('opacity', state.hasKey ? '0' : '1');
  const flies = svg.querySelector('#fireflies');
  if (flies) flies.setAttribute('opacity', state.hasFireflies ? '0' : '1');
}
