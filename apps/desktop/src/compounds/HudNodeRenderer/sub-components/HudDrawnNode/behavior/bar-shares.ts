/* @layer renderer-hud @kind logic */
import { resolveValue } from '@rotp/hud';
import type { HudBarSpec } from '@rotp/hud';
import type { StyleScope } from '../../../behavior/hud-node-style.type';

const within = (share: number): number => Math.min(1, Math.max(0, share));

const barShares = ({ value, max, segments = 1 }: HudBarSpec, scope: StyleScope): number[] => {
  const cells = Math.max(1, Math.round(resolveValue(segments, scope)));
  const most = resolveValue(max, scope);
  const filled = most > 0 ? within(resolveValue(value, scope) / most) * cells : 0;
  return Array.from({ length: cells }, (_cell, index) => within(filled - index));
};

export { barShares };
