/* @layer bridge-wasm @kind logic */
import type { CellBox } from '../../shadow-casting-types';
import { TILE_PX } from '../area-tiles';
import { bridgeCells } from './bridge-cells';
import { hangDeck } from './hang-deck';
import { DECK_FROM, DECK_TO } from './height-scene.constants';
import type { SceneDraft } from './height-scene.type';

const hangBridges = (draft: SceneDraft, bridges: readonly CellBox[]): void =>
  hangDeck(draft, bridgeCells(bridges, draft.width / TILE_PX), { from: DECK_FROM, to: DECK_TO });

export { hangBridges };
