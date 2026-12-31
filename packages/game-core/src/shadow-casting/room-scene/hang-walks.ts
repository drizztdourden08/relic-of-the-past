/* @layer bridge-wasm @kind logic */
import { roomGroundLevelsOf } from '@rotp/game-data/light-data';
import { hangDeck } from '../height-scene';
import type { SceneDraft } from '../height-scene';
import { WALK_FROM, WALK_TO } from './room-scene.constants';

const passagesOf = (room: number): number[] => {
  const known = roomGroundLevelsOf(room), upper = known?.upper.cells ?? [];
  return (known?.lower?.cells ?? []).flatMap((level, cell) => (typeof level === 'number' && upper[cell] !== 'open' ? [cell] : []));
};

const hangWalks = (draft: SceneDraft, room: number): void => hangDeck(draft, passagesOf(room), { from: WALK_FROM, to: WALK_TO });

export { hangWalks };
