/* @layer bridge-wasm @kind logic */
import { layerAt } from './layer-at';
import { LAYER } from './snow-fall.constants';
import type { FallFrame } from './snow-fall.type';

const isShownAt = (frame: FallFrame, x: number, y: number): boolean => {
  if (x < 0 || y < 0 || x >= frame.width || y >= frame.height) return false;
  const layer = layerAt(frame, x, y);
  return layer !== LAYER.hud && layer !== LAYER.gap;
};

export { isShownAt };
