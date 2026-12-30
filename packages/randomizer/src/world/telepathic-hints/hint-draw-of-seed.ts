/* @layer shared-game @kind logic */
import { createRng } from '../../rng';
import { lastPlacesOf } from '../minigames/places/last-places-of';
import { minigameSettingsOf } from '../minigames/settings';
import { awkwardHints } from './awkward-hints';
import { hintsModeOfValues } from './hints-mode-of-values';
import { hintsStreamOf } from './hints-stream-of';
import { HINT_MESSAGE_IDS, ITEM_HINT_COUNT } from './telepathic-hints.constants';
import type { HintDraw, HintPlanSources } from './telepathic-hints.type';

const hintDrawOfSeed = ({ seed, snapshot, fillWorld }: Pick<HintPlanSources, 'seed' | 'snapshot' | 'fillWorld'>): HintDraw | undefined => {
  const mode = hintsModeOfValues(snapshot.values);
  if (mode === 'off') return undefined;
  const rng = createRng(hintsStreamOf(seed));
  const spots = rng.shuffle([...HINT_MESSAGE_IDS]);
  const awkward = awkwardHints(rng, {
    minigames: lastPlacesOf(minigameSettingsOf(snapshot.values)), settled: fillWorld.lockedVanilla,
  });
  return { mode, rng, spots, awkward, itemCount: Math.min(ITEM_HINT_COUNT[mode], spots.length - awkward.length) };
};

export { hintDrawOfSeed };
