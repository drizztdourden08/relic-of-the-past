/* @layer bridge-wasm @kind logic */
import { PLAN_CHANNELS } from '../height-scene';
import type { LightScene } from '../height-scene';

const groundAt = ({ plan, width, height }: LightScene, x: number, y: number): number => {
  const col = Math.min(width - 1, Math.max(0, Math.round(x))), row = Math.min(height - 1, Math.max(0, Math.round(y)));
  return plan[(row * width + col) * PLAN_CHANNELS] ?? 0;
};

export { groundAt };
