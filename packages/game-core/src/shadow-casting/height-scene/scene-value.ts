/* @layer bridge-wasm @kind logic */
import { PLAN_CHANNELS } from './height-scene.constants';
import type { LightScene } from './height-scene.type';
import { pieceLift } from './piece-lift';

const isHeight = (layer: 'surface' | 'plan' | 'marks', channel: number): boolean => layer === 'plan' || (layer === 'surface' && channel === 1);

const sceneValue = (scene: LightScene, layer: 'surface' | 'plan' | 'marks', channel: number, x: number, y: number): number => {
  if (!scene.pieces) return scene[layer][(y * scene.width + x) * PLAN_CHANNELS + channel] ?? 0;
  for (const piece of scene.pieces) {
    const { left, top, scene: own } = piece, col = x - left, row = y - top;
    if (col < 0 || row < 0 || col >= own.width || row >= own.height) continue;
    return (own[layer][(row * own.width + col) * PLAN_CHANNELS + channel] ?? 0) + (isHeight(layer, channel) ? pieceLift(piece, col, row) : 0);
  }
  return 0;
};

export { sceneValue };
