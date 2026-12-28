/* @layer renderer-components @kind logic */
import type { PictureHit, StudioArt } from './studio-art.type';

const setPixels = (art: StudioArt, hits: readonly PictureHit[], value: number): StudioArt => {
  const cells = { ...art.cells };
  const copied = new Set<string>();
  for (const hit of hits) {
    const source = cells[hit.cell];
    if (!source) continue;
    const mine = copied.has(hit.cell) ? source : source.slice();
    mine[hit.index] = value;
    cells[hit.cell] = mine;
    copied.add(hit.cell);
  }
  return { ...art, cells };
};

export { setPixels };
