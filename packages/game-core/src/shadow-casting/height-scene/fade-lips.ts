/* @layer bridge-wasm @kind logic */
import type { AreaPixels } from '../area-tiles';
import { LIP_FADE_PX, SHORTEST_LIP } from './height-scene.constants';
import type { GroundBase } from './height-scene.type';

const fadeLips = ({ width, entries, palette, isInk }: AreaPixels, base: GroundBase, pixels: readonly number[]): GroundBase => {
  const { faces } = base, colorOf = (at: number): number => palette[entries[at] ?? 0] ?? 0;
  if (!faces) return base;
  const laid = { heights: base.heights.slice(), normalX: base.normalX.slice(), normalY: base.normalY.slice(), faces: faces.slice() };
  const isWall = (at: number): boolean => (faces[at] ?? 0) > 0;
  const isEnd = (at: number): boolean =>
    at % width < width - 1 && isWall(at) !== isWall(at + 1) && colorOf(at) === colorOf(at + 1) && isInk[entries[at] ?? 0] !== 1;
  const reach = (from: number, way: 1 | -1): number => {
    const row = Math.floor(from / width);
    let away = 0;
    const goesOn = (at: number): boolean => Math.floor(at / width) === row && colorOf(at) === colorOf(from) && isWall(at) === isWall(from);
    while (away < LIP_FADE_PX && goesOn(from + way * away)) away += 1;
    return away;
  };
  const fade = (end: number): void => {
    const left = reach(end, -1), right = reach(end + 1, 1), first = end - left + 1, last = end + right;
    if (Math.min(left, right) < SHORTEST_LIP) return;
    for (let at = first; at <= last; at += 1) {
      const along = (at - first + 0.5) / (left + right), share = along * along * (3 - 2 * along);
      for (const part of ['heights', 'normalX', 'normalY'] as const) laid[part][at] = (base[part][first] ?? 0) * (1 - share) + (base[part][last] ?? 0) * share;
      laid.faces[at] = (faces[first] ?? 0) * (1 - share) + (faces[last] ?? 0) * share;
    }
  };
  for (const at of pixels) if (isEnd(at)) fade(at);
  return { ...base, ...laid };
};

export { fadeLips };
