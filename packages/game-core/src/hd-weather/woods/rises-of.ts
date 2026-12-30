/* @layer bridge-wasm @kind logic */
import { HIGHEST_RISE, REACHED, WIDEST_CHINK, WIDEST_DOORWAY } from './woods.constants';

const risesOf = (ground: Uint8Array, width: number): Uint8Array => {
  const rise = new Uint8Array(ground.length), height = ground.length / width;
  for (let x = 0; x < width; x += 1) {
    let foot = height, gap = height, widest = 0;
    for (let y = height - 1; y >= 0; y -= 1) {
      const at = y * width + x, kind = ground[at] ?? 0;
      if (kind !== 0) {
        if (gap === 0) widest = WIDEST_CHINK;
        if (kind !== REACHED) widest = WIDEST_DOORWAY;
        gap += 1;
        continue;
      }
      if (gap > widest) foot = y + 1;
      for (let back = 0; back <= Math.min(gap, foot - y - 1); back += 1) rise[at + back * width] = Math.min(HIGHEST_RISE, foot - y - back);
      gap = 0;
    }
  }
  return rise;
};

export { risesOf };
