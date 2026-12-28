/* @layer renderer-components @kind logic */
import type { PictureHit, StudioArt } from './studio-art.type';

const setPixels = (art: StudioArt, hits: readonly PictureHit[], value: number): StudioArt => {
  const cells = { ...art.cells };
  const copied = new Set<string>();
  for (const hit of hits) {
    const source = cells[hit.cell];
    if (!source) continue;
    if (!copied.has(hit.cell)) {
      cells[hit.cell] = source.slice();
      copied.add(hit.cell);
    }
    cells[hit.cell][hit.index] = value;
  }
  return { ...art, cells };
};

export { setPixels };
