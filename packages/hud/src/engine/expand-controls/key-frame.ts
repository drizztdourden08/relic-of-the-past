/* @layer shared-hud @kind logic */
import type { HudControlSpot } from '../../types/hud-controls';
import type { KeyFrameLook } from './expand-controls.type';

const keyFrame = (
  rows: readonly (readonly string[])[], used: ReadonlySet<string>, { pitch, lean }: KeyFrameLook,
): HudControlSpot[] => {
  const held = rows.map((row) => row.filter((key) => used.has(key))).filter((row) => row.length > 0);
  const widest = Math.max(0, ...held.map((row) => row.length));
  return held.flatMap((row, y) => row.map((at, x) => (
    { at, x: (x + (widest - row.length) * lean) * pitch, y: y * pitch }
  )));
};

export { keyFrame };
