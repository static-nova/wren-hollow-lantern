// Shared constants for The Last Light of Wren Hollow.
// One job: every number, colour and line of dialogue the rest of the game
// reads, so tuning the scene never means hunting through logic.

export const VIEW = { width: 1280, height: 720 };
export const GROUND_Y = 648; // where Pip's feet rest when he walks the path
export const WALK_SPEED = 260; // pixels per second
export const ARRIVE_DIST = 10;

export const COLORS = {
  skyTop: '#1b2340',
  skyMid: '#4a3a63',
  skyLow: '#c97e4e',
  seaDeep: '#2c4a6b',
  seaGlint: '#e8b06a',
  cliff: '#5d4a68',
  cliffDark: '#463652',
  grass: '#3f5a3c',
  grassDark: '#2f4630',
  path: '#8a7a63',
  pathEdge: '#6d5f4c',
  lighthouseCream: '#f2e3c2',
  lighthouseBand: '#b85c46',
  lighthouseRoof: '#3a3348',
  cottageWall: '#e8d5a8',
  cottageRoof: '#7a4a3a',
  oakTrunk: '#5a4030',
  oakLeaf: '#4a6b35',
  oakLeafLight: '#6b8f47',
  wellStone: '#8d8578',
  windowGlow: '#ffd489',
  lampGlow: '#ffe9a8',
};

// Hotspot geometry in scene coordinates. `at` is where Pip stands to use it.
export const HOTSPOTS = {
  oak: { label: 'Old Oak', hint: 'Something glints inside the hollow.', x: 96, y: 300, w: 210, h: 260, at: { x: 240, y: 610 } },
  well: { label: 'Stone Well', hint: 'Something glints far below, out of reach.', x: 520, y: 420, w: 130, h: 150, at: { x: 585, y: 610 } },
  fireflies: { label: 'Fireflies', hint: 'They drift just out of reach.', x: 660, y: 360, w: 130, h: 110, at: { x: 700, y: 600 } },
  maren: { label: 'Old Maren', hint: 'The retired keeper, waiting by the well.', x: 640, y: 430, w: 90, h: 170, at: { x: 660, y: 615 } },
  cottage: { label: "Maren's Cottage", hint: 'Warm light spills under the door.', x: 300, y: 380, w: 170, h: 190, at: { x: 385, y: 615 } },
  door: { label: 'Lighthouse Door', hint: 'Locked. The keyhole is shaped like a brass key.', x: 1024, y: 520, w: 110, h: 150, at: { x: 1079, y: 640 } },
  lamp: { label: 'The Lamp', hint: 'Dark, high above. It needs a living light.', x: 1012, y: 128, w: 136, h: 96, at: { x: 1079, y: 640 } },
};

export const ITEMS = {
  jar: { id: 'jar', name: 'Empty Jar', blurb: "Maren's jam jar, clean and waiting." },
  key: { id: 'key', name: 'Brass Key', blurb: 'Warm from the oak hollow. Cut for one lock.' },
  fireflies: { id: 'fireflies', name: 'Firefly Jar', blurb: 'A small summer, blinking inside glass.' },
};

export const DIALOGUE = {
  intro: [
    { who: 'Maren', text: 'Pip! There you are. The lamp went out at dusk, and night is coming fast.' },
    { who: 'Maren', text: 'The lighthouse door key is hidden in the old oak hollow. I hid it there myself, years ago.' },
    { who: 'Pip', text: 'And the lamp itself? What lights it, once I am inside?' },
    { who: 'Maren', text: 'Fireflies, love. Catch them in this jar — a living light is the only kind the old lamp trusts.' },
    { who: 'Maren', text: 'Go on. The whole hollow is counting on you.' },
  ],
  marenAfterKey: [
    { who: 'Maren', text: 'The brass key! You found it. I knew that hollow would keep it safe.' },
    { who: 'Maren', text: 'Now the fireflies, Pip. They gather by the well when the light fades.' },
  ],
  marenAfterDoor: [
    { who: 'Maren', text: 'The door is open! I can hear the hinges from here. Up you go, Pip.' },
  ],
  marenAfterLit: [
    { who: 'Maren', text: 'Look at it turn! Wren Hollow has its light back, thanks to you.' },
  ],
  marenIdle: [
    { who: 'Maren', text: 'The lamp, Pip. Key in the oak, fireflies in the jar, light in the lamp.' },
  ],
};
