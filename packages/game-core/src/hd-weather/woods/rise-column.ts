/* @layer bridge-wasm @kind logic */
import { HIGHEST_RISE, REACHED, WIDEST_CHINK, WIDEST_DOORWAY } from './woods.constants';

const riseColumn = (ground: Uint8Array, rise: Uint8Array, { x, width, height }: { x: number; width: number; height: number }): void => {
  let foot = height, gap = height, widest = 0;
  const pass = (kind: number): void => {
    if (gap === 0) widest = WIDEST_CHINK;
    if (kind !== REACHED) widest = WIDEST_DOORWAY;
    gap += 1;
  };
  const stand = (y: number): void => {
    if (gap > widest) foot = y + 1;
    const back = Math.min(gap, foot - y - 1);
    for (let below = 0; below <= back; below += 1) rise[(y + below) * width + x] = Math.min(HIGHEST_RISE, foot - y - below);
    gap = 0;
  };
  for (let y = height - 1; y >= 0; y -= 1) {
    const kind = ground[y * width + x] ?? 0;
    if (kind === 0) stand(y);
    else pass(kind);
  }
};

export { riseColumn };
