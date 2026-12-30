/* @layer bridge-wasm @kind logic */
import { FACE_NORMAL, FOOT_PX } from './height-scene.constants';
import type { CliffFaces, GroundBase, Nearest } from './height-scene.type';

const raiseCliffs = (base: GroundBase, { levels, lows, highs, pixels }: CliffFaces, { foot, brink }: { foot: Nearest; brink: Nearest }): GroundBase => {
  const heights = base.heights.slice(), normalX = base.normalX.slice(), normalY = base.normalY.slice();
  const faces = new Float32Array(heights.length);
  for (let at = 0; at < heights.length; at += 1) {
    const level = levels[at] ?? NaN;
    if (!Number.isFinite(level)) continue;
    heights[at] = level;
    normalX[at] = 0;
    normalY[at] = 0;
  }
  const plan = heights.slice();
  for (const at of pixels) {
    const away = foot.far[at] ?? Infinity, above = brink.far[at] ?? Infinity, low = lows[at] ?? 0, drop = (highs[at] ?? 0) - low;
    if (away === Infinity) continue;
    heights[at] = low + drop * (above === Infinity ? 1 : away / (away + above));
    plan[at] = low + drop * Math.min(1, Math.max(0, (away - 1) / FOOT_PX));
    faces[at] = away;
    normalX[at] = ((foot.across[at] ?? 0) / away) * FACE_NORMAL;
    normalY[at] = ((foot.down[at] ?? 0) / away) * FACE_NORMAL;
  }
  return { ...base, heights, plan, faces, normalX, normalY };
};

export { raiseCliffs };
