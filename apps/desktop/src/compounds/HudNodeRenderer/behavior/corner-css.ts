/* @layer renderer-hud @kind logic */
import type { CSSProperties } from 'react';
import type { HudBoxStyle, HudCorner } from '@rotp/hud';

const shapeOf = (corner: HudCorner): string => (corner === 'cut' ? 'bevel' : 'round');

const cornerCss = (corner: HudBoxStyle['corner']): CSSProperties => {
  if (corner === undefined) return {};
  const cornerShape = Array.isArray(corner) ? corner.map(shapeOf).join(' ') : shapeOf(corner);
  return { cornerShape } as CSSProperties;
};

export { cornerCss };
