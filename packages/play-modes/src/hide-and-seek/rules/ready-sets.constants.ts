/* @layer package @kind constants */
import { growingSizes } from './growing-sizes';
import type { HideRules, ReadySet } from './hide-rules.type';

const NORMAL: HideRules = {
  nextHider: 'last-finder',
  rounds: { kind: 'everybody' },
  hideSeconds: 180,
  roundSeconds: 900,
  picture: {
    kind: 'live',
    around: 'spot',
    everySeconds: 60,
    sizes: growingSizes(16, 'whole', 8),
    clues: [{ clue: 'world', step: 3 }, { clue: 'region', step: 5 }],
  },
  found: { range: 'near', tiles: 2 },
  hiderMoves: 'screen',
  places: { kinds: ['light', 'dark', 'houses', 'special'], regions: null },
  items: 'all',
  flyInBothWorlds: true,
  enemies: 'none',
  seekersSeeEachOther: false,
  points: { finders: 'place', hider: 'minutes' },
};

const QUICK: HideRules = {
  ...NORMAL,
  hideSeconds: 90,
  roundSeconds: 360,
  picture: { ...NORMAL.picture, everySeconds: 30, sizes: growingSizes(32, 'whole', 8) },
};

const HARD: HideRules = {
  ...NORMAL,
  picture: { ...NORMAL.picture, kind: 'still', clues: [] },
  places: { kinds: ['light', 'dark', 'houses', 'dungeons', 'special'], regions: null },
};

const READY_SETS: Readonly<Record<ReadySet, HideRules>> = { quick: QUICK, normal: NORMAL, hard: HARD };

export { READY_SETS };
