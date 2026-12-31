/* @layer bridge-wasm @kind logic */
import { sceneValue } from '../height-scene';
import type { LightScene } from '../height-scene';

const groundAt = (scene: LightScene, x: number, y: number): number => {
  const { width, height } = scene;
  const col = Math.min(width - 1, Math.max(0, Math.round(x))), row = Math.min(height - 1, Math.max(0, Math.round(y)));
  return sceneValue(scene, 'plan', 0, [col, row]);
};

export { groundAt };
