/* @layer bridge-wasm @kind logic */
import { TILE_PX } from '../area-tiles';
import { faceLooks } from './face-looks';
import { FACE_NORMAL } from './height-scene.constants';
import type { AreaSize, CliffFaces, CliffSides, GroundBase, Nearest } from './height-scene.type';
import { nearSlopes } from './near-slopes';
import { slopeHeights } from './slope-heights';

const raiseCliffs = (area: AreaSize, base: GroundBase, cliffs: CliffFaces, { foot, brink, sides }: { foot: Nearest; brink: Nearest; sides: CliffSides }): GroundBase => {
  const { levels, lows, highs, pixels } = cliffs;
  const { cols, width } = area, slopes = nearSlopes(area, base.tiles), slopeAt = slopeHeights(area, base.tiles, sides);
  const heights = base.heights.slice(), normalX = base.normalX.slice(), normalY = base.normalY.slice();
  const faces = new Float32Array(heights.length);
  for (let at = 0; at < heights.length; at += 1) {
    const level = levels[at] ?? NaN;
    if (Number.isNaN(level)) continue;
    const isSlope = !Number.isFinite(level) || slopes[Math.floor(at / width / TILE_PX) * cols + Math.floor((at % width) / TILE_PX)] === 1;
    const slope = isSlope ? slopeAt(at) : NaN;
    if (isSlope && Number.isNaN(slope)) continue;
    heights[at] = isSlope ? slope : level;
    normalX[at] = 0;
    normalY[at] = 0;
  }
  const plan = heights.slice(), lookAt = faceLooks(area, cliffs, foot);
  for (const at of pixels) {
    const away = foot.far[at] ?? Infinity, above = brink.far[at] ?? Infinity, low = lows[at] ?? 0, high = highs[at] ?? 0;
    if (away === Infinity) continue;
    const [across, down] = lookAt(at);
    heights[at] = low + (high - low) * (above === Infinity ? 1 : away / (away + above));
    plan[at] = high;
    faces[at] = away;
    normalX[at] = across * FACE_NORMAL;
    normalY[at] = down * FACE_NORMAL;
  }
  return { ...base, heights, plan, faces, normalX, normalY };
};

export { raiseCliffs };
