// The puzzle: what each hotspot does when Pip uses it.
// One job: the story's rules. Every branch reads the state, changes it, and
// says one line, so the game is solved from the story, not by trying
// everything on everything.

import { DIALOGUE, HOTSPOTS, ITEMS } from './config.js';
import { fillJar, gainItem } from './state.js';
import { marenLines, say } from './dialogue.js';

/** The one-line narration shown when a hotspot only has something to say. */
function narrate(dialogue, text) {
  say(dialogue, [{ who: '', text }]);
}

/**
 * Use a hotspot. Returns true when the click did story work (walk there
 * first is the caller's job). `finish` runs the ending once the lamp is lit.
 */
export function useHotspot(id, state, dialogue, finish) {
  switch (id) {
    case 'maren': {
      const lines = marenLines(state);
      const firstMeeting = !state.metMaren;
      state.metMaren = true;
      say(dialogue, lines, () => {
        if (firstMeeting && !state.hasJar) {
          gainItem(state, ITEMS.jar.id);
          say(dialogue, [{ who: '', text: 'Got the Empty Jar. It sits in your inventory strip, below.' }]);
        }
      });
      return true;
    }
    case 'oak': {
      if (!state.hasKey) {
        gainItem(state, ITEMS.key.id);
        say(dialogue, [
          { who: 'Pip', text: 'There — tucked in the hollow, wrapped in an old handkerchief. The brass key!' },
          { who: '', text: 'Got the Brass Key. Maren will want to hear about this.' },
        ]);
      } else {
        narrate(dialogue, 'The hollow is empty now, save for a sleepy woodlouse and the smell of rain.');
      }
      return true;
    }
    case 'fireflies': {
      if (state.hasFireflies) {
        narrate(dialogue, 'The jar glows softly in your pack. The fireflies blink back at their friends.');
      } else if (state.hasJar) {
        fillJar(state);
        say(dialogue, [
          { who: 'Pip', text: 'Got you! Easy now — in you go. A whole little summer in a jar.' },
          { who: '', text: 'The Empty Jar is now a Firefly Jar.' },
        ]);
      } else {
        narrate(dialogue, 'Fireflies drift over the well, just out of reach. Something to catch them in would help — Maren might have a jar.');
      }
      return true;
    }
    case 'well': {
      narrate(dialogue, 'The old well. Your voice comes back changed, and something glints far below — far out of reach.');
      return true;
    }
    case 'cottage': {
      narrate(dialogue, "Maren's cottage. Warm light spills under the door, and it smells of rosemary bread. She is waiting by the well, not inside.");
      return true;
    }
    case 'door': {
      if (state.doorOpen) {
        narrate(dialogue, 'The lighthouse door stands open. Salt air and old oil breathe out of the stairwell.');
      } else if (state.hasKey) {
        state.doorOpen = true;
        say(dialogue, [
          { who: '', text: 'The brass key turns with a deep, satisfied clunk. The lighthouse door swings open.' },
          { who: 'Pip', text: 'Now the lamp. It is dark up there — and I have exactly one jar of light.' },
        ]);
      } else {
        narrate(dialogue, 'Locked. The keyhole is shaped like a brass key, and the key is hidden somewhere in the hollow. Maren would know.');
      }
      return true;
    }
    case 'lamp': {
      if (state.lampLit) return true;
      if (!state.doorOpen) {
        narrate(dialogue, 'The lamp room is high above, behind a locked door. No ladder reaches it from outside.');
      } else if (!state.hasFireflies) {
        narrate(dialogue, 'The lamp is dark, its wick dry as bone. It needs a living light — the fireflies by the well, perhaps, caught in a jar.');
      } else {
        state.lampLit = true;
        finish();
      }
      return true;
    }
    default:
      return false;
  }
}

/** The hint a hotspot's tooltip shows, which may change with the story. */
export function hotspotHint(id, state) {
  if (id === 'door' && state.doorOpen) return 'Open. The stairwell breathes salt air.';
  if (id === 'door' && state.hasKey) return 'The brass key should fit this lock.';
  if (id === 'lamp' && state.doorOpen && state.hasFireflies) return 'The lamp is ready — and so is your jar.';
  if (id === 'fireflies' && state.hasJar) return 'Catch them in the jar!';
  if (id === 'oak' && state.hasKey) return 'Empty now, save for a woodlouse.';
  return HOTSPOTS[id].hint;
}
