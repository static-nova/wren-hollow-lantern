// Hands on the game: mouse, touch and keyboard.
// One job: turn a click on the scene into "walk there, then use that", and
// turn keys into the same walk and use. Nothing here decides the story.

import { ARRIVE_DIST, GROUND_Y, HOTSPOTS, VIEW, WALK_SPEED } from './config.js';
import { useHotspot } from './world.js';

/** Convert a pointer event on the SVG into scene coordinates. */
export function toScene(svg, event) {
  const rect = svg.getBoundingClientRect();
  return {
    x: ((event.clientX - rect.left) / rect.width) * VIEW.width,
    y: ((event.clientY - rect.top) / rect.height) * VIEW.height,
  };
}

/** The hotspot whose rectangle holds this scene point, or null. */
export function hotspotAt(point) {
  for (const [id, h] of Object.entries(HOTSPOTS)) {
    if (point.x >= h.x && point.x <= h.x + h.w && point.y >= h.y && point.y <= h.y + h.h) return id;
  }
  return null;
}

/** The nearest hotspot to Pip, for the keyboard's "use" key. */
export function nearestHotspot(state) {
  let best = null;
  let bestDist = Infinity;
  for (const [id, h] of Object.entries(HOTSPOTS)) {
    const cx = h.x + h.w / 2;
    const cy = h.y + h.h / 2;
    const d = Math.hypot(cx - state.pip.x, cy - (state.pip.y - 40));
    if (d < bestDist) {
      bestDist = d;
      best = id;
    }
  }
  return bestDist < 260 ? best : null;
}

/** Start walking toward a point on the ground, then use a hotspot on arrival. */
export function walkTo(state, point, hotspotId) {
  state.walkTarget = { x: Math.max(40, Math.min(VIEW.width - 40, point.x)), y: GROUND_Y };
  state.pending = hotspotId ?? null;
  state.selectedItem = null;
}

export function stopWalking(state) {
  state.walkTarget = null;
  state.pip.walking = false;
}

/** Move Pip while an arrow key is held. Called every frame from the loop. */
export function updateKeyboard(state, keys, dt) {
  const dir = (keys.has('ArrowLeft') ? -1 : 0) + (keys.has('ArrowRight') ? 1 : 0);
  if (dir === 0) return;
  state.walkTarget = null;
  state.pending = null;
  state.pip.facing = dir;
  state.pip.walking = true;
  state.pip.x = Math.max(40, Math.min(VIEW.width - 40, state.pip.x + dir * WALK_SPEED * dt));
}
export function updateWalk(state, dt, arrived) {
  if (!state.walkTarget) return;
  const dx = state.walkTarget.x - state.pip.x;
  const step = WALK_SPEED * dt;
  if (Math.abs(dx) <= Math.max(step, ARRIVE_DIST)) {
    state.pip.x = state.walkTarget.x;
    state.walkTarget = null;
    state.pip.walking = false;
    const pending = state.pending;
    state.pending = null;
    if (pending && arrived) arrived(pending);
    return;
  }
  state.pip.facing = dx > 0 ? 1 : -1;
  state.pip.walking = true;
  state.pip.x += Math.sign(dx) * step;
}

/** Wire the scene's pointer and the page's keys to the game. */
export function bindInput({ svg, state, dialogue, ui, finish }) {
  const tooltip = ui.tooltip;

  const doUse = (id) => useHotspot(id, state, dialogue, finish);

  svg.addEventListener('pointermove', (event) => {
    const id = hotspotAt(toScene(svg, event));
    svg.classList.toggle('hovering', id !== null);
    if (id) {
      tooltip.textContent = HOTSPOTS[id].label;
      tooltip.style.left = `${event.clientX + 14}px`;
      tooltip.style.top = `${event.clientY + 10}px`;
      tooltip.classList.add('show');
    } else {
      tooltip.classList.remove('show');
    }
  });
  svg.addEventListener('pointerleave', () => tooltip.classList.remove('show'));

  svg.addEventListener('click', (event) => {
    if (!state.started || state.finished) return;
    state.clicks += 1;
    const point = toScene(svg, event);
    const id = hotspotAt(point);
    if (id) {
      const spot = HOTSPOTS[id];
      walkTo(state, spot.at, id);
    } else {
      walkTo(state, point, null);
    }
  });

  const keys = new Set();
  window.addEventListener('keydown', (event) => {
    if (!state.started || state.finished) return;
    if (['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'].includes(event.key)) {
      event.preventDefault();
      keys.add(event.key);
    }
    if (event.key === 'e' || event.key === 'E' || event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      const id = nearestHotspot(state);
      if (id) {
        const spot = HOTSPOTS[id];
        walkTo(state, spot.at, id);
      }
    }
  });
  window.addEventListener('keyup', (event) => {
    keys.delete(event.key);
    if (keys.size === 0) state.pip.walking = false;
  });

  return { doUse, keys };
}
