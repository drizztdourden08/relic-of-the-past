/* @layer bridge-wasm @kind logic */
import type { CellBox } from '../../shadow-casting-types';
import { TILE_PX } from '../area-tiles';
import { bridgeCells } from './bridge-cells';
import { DECK_FROM, DECK_TO } from './height-scene.constants';
import type { SceneDraft } from './height-scene.type';

const hangBridges = ({ width, hangFrom, hangTo }: SceneDraft, bridges: readonly CellBox[]): void => {
  const cols = width / TILE_PX;
  for (const cell of bridgeCells(bridges, cols)) {
    const start = Math.floor(cell / cols) * TILE_PX * width + (cell % cols) * TILE_PX;
    for (let row = 0; row < TILE_PX; row += 1) {
      hangFrom.fill(DECK_FROM, start + row * width, start + row * width + TILE_PX);
      hangTo.fill(DECK_TO, start + row * width, start + row * width + TILE_PX);
    }
  }
};

export { hangBridges };
