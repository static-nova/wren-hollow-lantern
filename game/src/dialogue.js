// The dialogue box: a queue of lines, typed out one character at a time.
// One job: show what people say, and remember that Maren's lines change
// with what Pip has already done.

import { DIALOGUE } from './config.js';

const TYPE_MS = 18; // milliseconds per character

export function createDialogue() {
  return {
    lines: [], // {who, text} still to show
    current: null, // line being typed/shown
    shown: 0, // characters of current.text revealed
    typing: false,
    timer: 0,
    onDone: null, // called with no arguments when the queue empties
  };
}

/** Queue lines and show the first. `onDone` runs when the last line closes. */
export function say(dialogue, lines, onDone) {
  dialogue.lines = [...lines];
  dialogue.onDone = onDone ?? null;
  nextLine(dialogue);
}

export function nextLine(dialogue) {
  const line = dialogue.lines.shift();
  if (!line) {
    dialogue.current = null;
    dialogue.typing = false;
    if (dialogue.onDone) {
      const done = dialogue.onDone;
      dialogue.onDone = null;
      done();
    }
    return;
  }
  dialogue.current = line;
  dialogue.shown = 0;
  dialogue.typing = true;
}

export function updateDialogue(dialogue, dt) {
  if (!dialogue.typing || !dialogue.current) return;
  dialogue.timer += dt * 1000;
  while (dialogue.timer >= TYPE_MS && dialogue.shown < dialogue.current.text.length) {
    dialogue.timer -= TYPE_MS;
    dialogue.shown += 1;
  }
  if (dialogue.shown >= dialogue.current.text.length) dialogue.typing = false;
}

/** Clicking the box: finish the line, or move to the next one. */
export function advanceDialogue(dialogue) {
  if (!dialogue.current) return;
  if (dialogue.typing) {
    dialogue.shown = dialogue.current.text.length;
    dialogue.typing = false;
    return;
  }
  nextLine(dialogue);
}

export function dialogueVisible(dialogue) {
  return dialogue.current !== null;
}

/** Which lines Maren says right now: she remembers what Pip has done. */
export function marenLines(state) {
  if (state.lampLit) return DIALOGUE.marenAfterLit;
  if (state.doorOpen) return DIALOGUE.marenAfterDoor;
  if (state.hasKey) return DIALOGUE.marenAfterKey;
  if (state.metMaren) return DIALOGUE.marenIdle;
  return DIALOGUE.intro;
}
