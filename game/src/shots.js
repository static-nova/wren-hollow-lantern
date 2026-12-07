// The screenshot scenes behind ?shot=cover|start|puzzle|end.
// One job: play the real rules forward from a fresh world to each frame, so
// every screenshot is a state the game itself can reach — never a mock-up.
import { HOTSPOTS } from './config.js';
import { advanceDialogue } from './dialogue.js';
import { useHotspot } from './world.js';

/** Run a dialogue queue to its end, letting every onDone callback fire. */
function drain(dialogue) {
  let guard = 0;
  while (dialogue.current && guard < 200) {
    advanceDialogue(dialogue);
    advanceDialogue(dialogue);
    guard += 1;
  }
}

/** Put Pip beside a hotspot, as if he had walked there. */
function standAt(state, id) {
  const at = HOTSPOTS[id].at;
  state.pip.x = at.x;
  state.pip.y = at.y;
  state.pip.facing = id === 'door' || id === 'lamp' ? 1 : -1;
}

/**
 * Set the game to the named scene and return which overlay it shows.
 * Cover: Maren's key line open, key and jar in the inventory.
 * Start: the title screen over the fresh scene. Puzzle: the lighthouse door
 * open, the jar full of fireflies. End: the lamp lit, the ending showing.
 */
export function stageShot(name, { state, dialogue, finish }) {
  const use = (id) => {
    standAt(state, id);
    useHotspot(id, state, dialogue, finish);
  };
  if (name === 'cover') {
    use('maren');
    drain(dialogue);
    use('oak');
    drain(dialogue);
    use('maren'); // her "you found the key" line stays open for the shot
    state.pip.x = 700;
    state.pip.y = 648;
    state.pip.facing = -1;
    return { overlay: 'none' };
  }
  if (name === 'puzzle') {
    use('maren');
    drain(dialogue);
    use('oak');
    drain(dialogue);
    use('fireflies');
    drain(dialogue);
    use('door');
    drain(dialogue);
    standAt(state, 'door');
    return { overlay: 'none' };
  }
  if (name === 'end') {
    use('maren');
    drain(dialogue);
    use('oak');
    drain(dialogue);
    use('fireflies');
    drain(dialogue);
    use('door');
    drain(dialogue);
    use('lamp');
    return { overlay: 'ending' };
  }
  return { overlay: 'title' };
}
