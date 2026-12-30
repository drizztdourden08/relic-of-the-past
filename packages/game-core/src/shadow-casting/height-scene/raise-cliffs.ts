/* @layer bridge-wasm @kind logic */
import { faceLooks } from './face-looks';
import { FACE_NORMAL } from './height-scene.constants';
import type { AreaSize, CliffFaces, GroundBase, Nearest } from './height-scene.type';
import { layGround } from './lay-ground';

const raiseCliffs = (area: AreaSize, base: GroundBase, cliffs: CliffFaces, { foot, brink, cells }: { foot: Nearest; brink: Nearest; cells: Float32Array }): GroundBase => {
  const laid = { heights: base.heights.slice(), normalX: base.normalX.slice(), normalY: base.normalY.slice() };
  layGround(area, base.tiles, cliffs.levels, { cells, laid });
  const plan = laid.heights.slice(), faces = new Float32Array(plan.length), lookAt = faceLooks(area, cliffs, foot);
  const shareOf = (at: number, away: number): number => {
    const above = brink.far[at] ?? Infinity;
    return above === Infinity ? 1 : away / (away + above);
  };
  for (const at of cliffs.pixels) {
    const away = foot.far[at] ?? Infinity, low = cliffs.lows[at] ?? 0, high = cliffs.highs[at] ?? 0;
    if (away === Infinity) continue;
    const [across, down] = lookAt(at);
    laid.heights[at] = low + (high - low) * shareOf(at, away);
    plan[at] = high;
    faces[at] = away;
    laid.normalX[at] = across * FACE_NORMAL;
    laid.normalY[at] = down * FACE_NORMAL;
  }
  return { ...base, ...laid, plan, faces };
};

export { raiseCliffs };
