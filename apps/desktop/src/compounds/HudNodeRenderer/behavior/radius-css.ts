/* @layer renderer-hud @kind logic */
import { resolveValue } from '@rotp/hud';
import type { CSSProperties } from 'react';
import type { HudRadius } from '@rotp/hud';
import type { StyleScope } from './hud-node-style.type';

const radiusCss = (radius: HudRadius | undefined, scope: StyleScope, unit: number): CSSProperties => {
  if (radius === undefined) return {};
  if (Array.isArray(radius)) {
    const [tl, tr, br, bl] = radius.map((corner) => resolveValue(corner, scope) * unit);
    return { borderRadius: `${tl}px ${tr}px ${br}px ${bl}px` };
  }
  return { borderRadius: `${resolveValue(radius, scope) * unit}px` };
};

export { radiusCss };
