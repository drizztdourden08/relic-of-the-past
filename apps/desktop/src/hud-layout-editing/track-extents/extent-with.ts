/* @layer renderer-components @kind logic */
import type { Extent, Value } from '@rotp/hud';
import type { ExtentUnit } from './track-extents.type';

const extentWith = (unit: ExtentUnit, next: Value): Extent => {
  if (unit === 'pct') return { pct: next };
  if (unit === 'data' && typeof next !== 'number') return next;
  return { px: next };
};

export { extentWith };
