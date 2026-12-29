/* @layer bridge-wasm @kind logic */
import type { Landing } from '../world-map-water.type';

const nearestLanding = (body: readonly number[], reached: readonly number[], size: number, best: Landing): Landing => {
  const found = { ...best };
  for (const at of body) {
    const [x, y] = [at % size, Math.floor(at / size)];
    for (const from of reached) {
      const gap = Math.max(Math.abs(x - (from % size)), Math.abs(y - Math.floor(from / size)));
      if (gap < found.gap) Object.assign(found, { at, from, gap });
    }
  }
  return found;
};

export { nearestLanding };
