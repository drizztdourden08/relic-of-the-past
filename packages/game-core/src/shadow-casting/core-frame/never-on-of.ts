/* @layer bridge-wasm @kind logic */
import { GROUND_LAYERS, LOWER_LAYERS, PLAIN_LAYER, VEIL_LAYER } from './core-frame.constants';
import type { CastCover } from './core-frame.type';

const neverOnOf = ({ layers, floor }: CastCover, isLow: boolean): number => {
  const isOnLower = (floor & LOWER_LAYERS) !== 0;
  if ((layers & PLAIN_LAYER) !== 0 || (isOnLower && (isLow || (layers & GROUND_LAYERS) !== 0))) return layers | GROUND_LAYERS;
  return isLow && (floor & GROUND_LAYERS) !== 0 ? layers | VEIL_LAYER : layers;
};

export { neverOnOf };
