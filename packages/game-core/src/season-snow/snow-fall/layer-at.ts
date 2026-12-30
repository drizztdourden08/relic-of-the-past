/* @layer bridge-wasm @kind logic */
import { LAYER } from './snow-fall.constants';
import type { FallFrame } from './snow-fall.type';

const MASK_CHANNELS = 2;

const layerAt = ({ scene: { mask } }: FallFrame, x: number, y: number): number => mask.data[(y * mask.width + x) * MASK_CHANNELS] ?? 0;

const isShownAt = (frame: FallFrame, x: number, y: number): boolean => {
  if (x < 0 || y < 0 || x >= frame.width || y >= frame.height) return false;
  const layer = layerAt(frame, x, y);
  return layer !== LAYER.hud && layer !== LAYER.gap;
};

export { isShownAt, layerAt };
