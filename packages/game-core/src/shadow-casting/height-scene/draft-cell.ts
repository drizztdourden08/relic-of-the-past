/* @layer bridge-wasm @kind logic */
import type { SceneDraft } from './height-scene.type';

const draftCell = ({ width, height }: SceneDraft, at: { x: number; y: number }): number => {
  const y = Math.round(at.y);
  return at.x < 0 || y < 0 || at.x >= width || y >= height ? -1 : y * width + at.x;
};

export { draftCell };
