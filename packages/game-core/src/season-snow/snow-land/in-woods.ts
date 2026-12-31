/* @layer bridge-wasm @kind logic */
import { TILE_PX } from '../../shadow-casting/area-tiles';
import { riseAt } from './rise-at';
import { RISE_EDGE, WOODS_INKS, WOODS_SHARE } from './snow-land.constants';
import type { LandFacts } from './snow-land.type';
import { valueAt } from './value-at';

const inWoods = ({ cover, entries, scene, width, cols }: LandFacts, count: number): Uint8Array => {
  const woods = new Uint8Array(count);
  if (cover === 'ash') return woods;
  let floor = 0;
  for (let cell = 0; cell < entries.length; cell += 1) {
    if (!WOODS_INKS.has(valueAt(entries, cell)) || Math.abs(riseAt(scene, cell)) > RISE_EDGE) continue;
    woods[Math.floor(cell / width / TILE_PX) * cols + Math.floor((cell % width) / TILE_PX)] = 1;
    floor += 1;
  }
  return floor > entries.length * WOODS_SHARE ? woods : woods.fill(0);
};

export { inWoods };
