/* @layer bridge-wasm @kind logic */
import type { PassTarget } from '../gl-passes';
import type { LightScene } from '../height-scene';
import type { Rect } from '../joined-land';

const partOf = (part: Rect | undefined, target: PassTarget, { width, height }: LightScene, by = 0): readonly [x: number, y: number, width: number, height: number] | undefined => {
  if (!part) return undefined;
  const across = target.width / width, down = target.height / height;
  const left = Math.floor(Math.max(0, part.left - by) * across), top = Math.floor(Math.max(0, part.top - by) * down);
  return [left, top, Math.ceil(Math.min(width, part.right + by) * across) - left, Math.ceil(Math.min(height, part.bottom + by) * down) - top];
};

export { partOf };
