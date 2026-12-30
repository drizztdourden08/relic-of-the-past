/* @layer bridge-wasm @kind logic */
import type { CoreCast } from '../../shadow-casting/core-frame';
import { OVAL_REACH } from '../season-movers/season-movers.constants';
import { BODY_PARTS, FEET } from './leaf-paint.constants';

const castFeet = (casts: readonly CoreCast[], above: number): Float32Array => {
  const feet = new Float32Array(FEET * BODY_PARTS);
  casts.slice(0, FEET - 1).forEach(({ ground, bottom, height }, at) => {
    feet[(at + 1) * BODY_PARTS] = (ground >= 0 && ground - bottom <= height + OVAL_REACH ? ground : bottom + height) + above;
  });
  return feet;
};

export { castFeet };
