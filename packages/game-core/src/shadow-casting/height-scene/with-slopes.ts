/* @layer bridge-wasm @kind logic */
import type { AreaSize, GroundBase } from './height-scene.type';
import { unitNormal } from './unit-normal';

const withSlopes = ({ width, height }: AreaSize, tiles: GroundBase['tiles'], heights: Float32Array): GroundBase => {
  const normalX = new Float32Array(heights.length), normalY = new Float32Array(heights.length);
  for (let y = 0; y < height; y += 1) {
    const row = y * width, above = Math.max(0, y - 1) * width, below = Math.min(height - 1, y + 1) * width;
    for (let x = 0; x < width; x += 1) {
      const west = heights[row + Math.max(0, x - 1)] ?? 0, east = heights[row + Math.min(width - 1, x + 1)] ?? 0;
      const slope = unitNormal((west - east) / 2, ((heights[above + x] ?? 0) - (heights[below + x] ?? 0)) / 2, 1);
      normalX[row + x] = slope.normalX;
      normalY[row + x] = slope.normalY;
    }
  }
  return { tiles, heights, plan: heights, faces: null, normalX, normalY };
};

export { withSlopes };
