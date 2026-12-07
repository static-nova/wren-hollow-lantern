// The game's memory: flags, inventory and the clock.
// One job: hold what happened so far, and nothing else. The world reads it,
// the renderer draws it, and the dialogue remembers through it.

import { ITEMS } from './config.js';

export function createState() {
  return {
    started: false, // title screen dismissed
    finished: false, // ending reached
    metMaren: false,
    hasKey: false,
    hasJar: false,
    hasFireflies: false,
    doorOpen: false,
    lampLit: false,
    inventory: [], // item ids, in the order they were gained
    clicks: 0,
    startedAt: 0, // performance.now() when the title was dismissed
    elapsedMs: 0,
    pip: { x: 640, y: 648, facing: 1, walking: false },
    walkTarget: null, // {x, y} or null
    pending: null, // hotspot id to use once Pip arrives, or null
    selectedItem: null, // inventory item id armed for "use on" clicks
  };
}

/** Add an item to the strip, keeping the two-slot order: jar first, key second. */
export function gainItem(state, id) {
  if (state.inventory.includes(id)) return false;
  state.inventory.push(id);
  if (id === ITEMS.key.id) state.hasKey = true;
  if (id === ITEMS.jar.id) state.hasJar = true;
  if (id === ITEMS.fireflies.id) state.hasFireflies = true;
  return true;
}

/** The empty jar becomes the jar of fireflies: same slot, new contents. */
export function fillJar(state) {
  const at = state.inventory.indexOf(ITEMS.jar.id);
  if (at === -1) return false;
  state.inventory[at] = ITEMS.fireflies.id;
  state.hasJar = false;
  state.hasFireflies = true;
  return true;
}

/** What the inventory strip shows: two slots, filled left to right. */
export function inventorySlots(state) {
  return [state.inventory[0] ?? null, state.inventory[1] ?? null];
}

export function playSeconds(state) {
  return Math.max(0, Math.round(state.elapsedMs / 1000));
}
