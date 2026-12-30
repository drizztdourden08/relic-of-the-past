/* @layer bridge-wasm @kind logic */
import { TILE_PX } from '../area-tiles';
import type { DeckSpan, SceneDraft } from './height-scene.type';

const hangDeck = ({ width, height, hangFrom, hangTo }: SceneDraft, cells: readonly number[], { from, to }: DeckSpan): void => {
  const cols = width / TILE_PX;
  const fill = (cell: number, rim: number, low: number): void => {
    const left = (cell % cols) * TILE_PX, top = Math.floor(cell / cols) * TILE_PX;
    const first = Math.max(0, left - rim), last = Math.min(width, left + TILE_PX + rim);
    for (let row = Math.max(0, top - rim); row < Math.min(height, top + TILE_PX + rim); row += 1) {
      hangFrom.fill(low, row * width + first, row * width + last);
      hangTo.fill(to, row * width + first, row * width + last);
    }
  };
  for (const cell of cells) fill(cell, 1, to);
  for (const cell of cells) fill(cell, 0, from);
};

export { hangDeck };
