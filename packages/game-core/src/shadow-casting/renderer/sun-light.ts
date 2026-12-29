/* @layer bridge-wasm @kind logic */
import type { ShadowMood } from '../../shadow-casting-types';
import { DEGREES } from './renderer.constants';
import type { SunLight } from './renderer.type';

const sunLight = ({ sun }: ShadowMood): SunLight => {
  const { direction, elevation, softness } = sun;
  const x = Math.cos(direction * DEGREES), y = Math.sin(direction * DEGREES);
  const rise = Math.max(4, elevation) * DEGREES;
  return {
    flat: [x, y, Math.tan(rise)],
    vector: [x * Math.cos(rise), y * Math.cos(rise), Math.sin(rise)],
    softness,
  };
};

export { sunLight };
