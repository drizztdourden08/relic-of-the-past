/* @layer shared-hud @kind logic */
import type { HudControlSpot } from '../../types/hud-controls';

const keyFrame = (
  rows: readonly (readonly string[])[], used: ReadonlySet<string>, pitch: number,
): HudControlSpot[] => {
  const held = rows.filter((row) => row.some((key) => used.has(key)));
  const columns = [...new Set(held.flatMap((row) => row.flatMap((key, at) => (used.has(key) ? [at] : []))))]
    .sort((a, b) => a - b);
  return held.flatMap((row, y) => row.flatMap((key, at) => (
    used.has(key) ? [{ at: key, x: columns.indexOf(at) * pitch, y: y * pitch }] : []
  )));
};

export { keyFrame };
