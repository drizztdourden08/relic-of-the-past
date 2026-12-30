/* @layer bridge-wasm @kind logic */
import { CANOPY_GAP_PX } from './height-scene.constants';
import type { SceneDraft } from './height-scene.type';

const closeCanopy = ({ width, height, hangFrom, hangTo, hangLeaves }: SceneDraft): void => {
  const isCrown = (cell: number): boolean => (hangTo[cell] ?? 0) > 0 && (hangLeaves[cell] ?? 0) > 0;
  const fill = (from: number, to: number): void => {
    const low = Math.max(hangFrom[from] ?? 0, hangFrom[to] ?? 0), high = Math.min(hangTo[from] ?? 0, hangTo[to] ?? 0);
    if (high <= low) return;
    hangFrom.fill(low, from + 1, to);
    hangTo.fill(high, from + 1, to);
    hangLeaves.fill(hangLeaves[from] ?? 0, from + 1, to);
  };
  for (let row = 0; row < height; row += 1) {
    let last = -Infinity;
    for (let cell = row * width; cell < (row + 1) * width; cell += 1) {
      if (!isCrown(cell)) continue;
      if (cell - last > 1 && cell - last <= CANOPY_GAP_PX) fill(last, cell);
      last = cell;
    }
  }
};

export { closeCanopy };
