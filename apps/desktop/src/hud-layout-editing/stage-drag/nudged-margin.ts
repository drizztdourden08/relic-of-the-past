/* @layer renderer-components @kind logic */
import { offsetOf, withOffset } from '../offset';
import { NUDGE_KEYS, NUDGE_STEP, NUDGE_STRIDE } from './stage-drag.constants';
import type { Edges } from '@rotp/hud';

const nudgedMargin = (
  margin: Edges | undefined, key: string, isStride: boolean,
): { margin: Edges | undefined } | null => {
  const way = NUDGE_KEYS[key];
  if (!way) return null;
  const step = isStride ? NUDGE_STRIDE : NUDGE_STEP;
  const held = offsetOf(margin);
  return { margin: withOffset(margin, { x: held.x + way.x * step, y: held.y + way.y * step }) };
};

export { nudgedMargin };
