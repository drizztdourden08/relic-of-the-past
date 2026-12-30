/* @layer bridge-wasm @kind logic */
import type { SceneDraft } from './height-scene.type';

const claimEnds = ({ width, height, footing, rise, normalX, normalY, leaves }: SceneDraft): void => {
  const claim = (cell: number, from: number): void => {
    if ((footing[cell] ?? 0) > 0 || (leaves[from] ?? 0) === 0) return;
    for (const values of [footing, rise, normalX, normalY, leaves]) values[cell] = values[from] ?? 0;
  };
  for (let row = 0; row < height; row += 1) {
    claim(row * width, row * width + 1);
    claim((row + 1) * width - 1, (row + 1) * width - 2);
  }
};

export { claimEnds };
