/* @layer bridge-wasm @kind logic */
import type { SceneDraft } from './height-scene.type';

const standLevel = ({ width, stands }: SceneDraft, ground: Float32Array) => (cell: number): number => {
  const own = ground[cell] ?? 0, row = stands[cell] ?? 0;
  return row > 0 ? Math.min(own, ground[row * width + (cell % width)] ?? own) : own;
};

export { standLevel };
