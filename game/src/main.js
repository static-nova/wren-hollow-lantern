// The front door: build the scene, run the loop, keep the page's boxes
// (dialogue, inventory, title, ending) in step with the game.
// One job: glue. The story lives in world.js, the picture in render.js.

import { ITEMS } from './config.js';
import { advanceDialogue, createDialogue, dialogueVisible, updateDialogue } from './dialogue.js';
import { bindInput, updateKeyboard, updateWalk } from './input.js';
import { buildScene, updateScene } from './render.js';
import { stageShot } from './shots.js';
import { createState, inventorySlots, playSeconds } from './state.js';
import { useHotspot } from './world.js';

const $ = (id) => document.getElementById(id);

const ITEM_ICONS = {
  jar: '<span class="icon jar" aria-hidden="true"></span>',
  key: '<span class="icon key" aria-hidden="true"></span>',
  fireflies: '<span class="icon fireflies" aria-hidden="true"></span>',
};

function renderInventory(state) {
  const slots = $('inventory-slots');
  const [first, second] = inventorySlots(state);
  slots.innerHTML = [first, second].map((id) => {
    if (!id) return '<div class="slot empty" aria-label="Empty inventory slot"></div>';
    const item = ITEMS[id];
    return `<div class="slot" title="${item.name} — ${item.blurb}" aria-label="${item.name}">${ITEM_ICONS[id]}<span class="slot-name">${item.name}</span></div>`;
  }).join('');
}

function renderDialogue(dialogue) {
  const box = $('dialogue-box');
  if (!dialogueVisible(dialogue)) {
    box.classList.remove('show');
    return;
  }
  const line = dialogue.current;
  box.classList.add('show');
  $('dialogue-who').textContent = line.who || '· · ·';
  $('dialogue-text').textContent = line.text.slice(0, dialogue.shown);
  $('dialogue-next').textContent = dialogue.typing ? '▸▸' : '▸';
}

function showEnding(state) {
  $('ending-time').textContent = `${playSeconds(state)}s`;
  $('ending-clicks').textContent = String(state.clicks);
  $('ending').classList.add('show');
}

function main() {
  const state = createState();
  const dialogue = createDialogue();
  const mount = $('scene-mount');
  const svg = buildScene(state);
  mount.appendChild(svg);

  const ui = { tooltip: $('tooltip') };

  const finish = () => {
    state.finished = true;
    state.elapsedMs = performance.now() - state.startedAt;
    updateScene(svg, state, performance.now());
    setTimeout(() => showEnding(state), 1400);
  };

  const input = bindInput({ svg, state, dialogue, ui, finish });

  $('dialogue-box').addEventListener('click', () => advanceDialogue(dialogue));
  $('begin-btn').addEventListener('click', () => {
    state.started = true;
    state.startedAt = performance.now();
    $('title').classList.remove('show');
  });
  $('again-btn').addEventListener('click', () => window.location.reload());

  // ?shot= stages a real play-through state for screenshots. Without it the
  // game starts on the title screen, as a player would meet it.
  const params = new URLSearchParams(window.location.search);
  const shot = params.get('shot');
  if (shot) {
    state.started = true;
    state.startedAt = performance.now();
    const staged = stageShot(shot, { state, dialogue, finish });
    if (staged.overlay === 'title') $('title').classList.add('show');
    else $('title').classList.remove('show');
  } else {
    $('title').classList.add('show');
  }

  let last = performance.now();
  let lastInventory = '';
  function frame(now) {
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    if (state.started && !state.finished) state.elapsedMs = now - state.startedAt;
    updateKeyboard(state, input.keys, dt);
    updateWalk(state, dt, (id) => {
      // Arrived: use the hotspot. Its own lines may open the dialogue box.
      useHotspot(id, state, dialogue, finish);
    });
    updateDialogue(dialogue, dt);
    updateScene(svg, state, now);
    renderDialogue(dialogue);
    const inv = state.inventory.join(',');
    if (inv !== lastInventory) {
      lastInventory = inv;
      renderInventory(state);
    }
    requestAnimationFrame(frame);
  }
  renderInventory(state);
  requestAnimationFrame(frame);

  // Handles for the play-test driver: real clicks go through the page, but
  // the driver reads the state to know when the story has moved on.
  window.__game = { state, dialogue, start: () => $('begin-btn').click() };
}

main();
