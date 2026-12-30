/* @layer bridge-wasm @kind logic */
import type { EntitySpot } from '../../entity-light-types';
import type { LightPart } from '../light-parts';
import { eachDot } from './each-dot';
import type { FoundSpot } from './spot-finding.type';

const isAsked = ({ rows, tiles }: EntitySpot, part: LightPart): boolean =>
  (rows.length === 0 || rows.includes(part.row)) && (tiles.length === 0 || tiles.some(([first, last]) => part.tile >= first && part.tile <= last));

const findSpot = (vram: Uint16Array, parts: readonly LightPart[], spot: EntitySpot): FoundSpot | null => {
  const colors = new Set(spot.colors);
  const sum = { x: 0, y: 0, far: 0, count: 0, bottom: -Infinity };
  for (const part of parts) {
    sum.bottom = Math.max(sum.bottom, part.y + part.size);
    if (!isAsked(spot, part)) continue;
    eachDot(vram, part, colors, (x, y) => {
      sum.x += x;
      sum.y += y;
      sum.far += x * x + y * y;
      sum.count += 1;
    });
  }
  if (sum.count === 0) return null;
  const x = sum.x / sum.count, y = sum.y / sum.count;
  const spread = Math.sqrt(Math.max(0, sum.far / sum.count - x * x - y * y));
  return { x: x + 0.5, y: y + 0.5, radius: spread * Math.SQRT2 + 0.5, bottom: sum.bottom };
};

export { findSpot };
