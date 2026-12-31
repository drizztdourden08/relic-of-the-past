/* @layer bridge-wasm @kind logic */
import { MASK_CHANNELS } from './snow-fall.constants';
import type { FallFrame } from './snow-fall.type';

const layerAt = ({ scene: { mask } }: FallFrame, x: number, y: number): number => mask.data[(y * mask.width + x) * MASK_CHANNELS] ?? 0;

export { layerAt };
