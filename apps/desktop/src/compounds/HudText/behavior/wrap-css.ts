/* @layer renderer-hud @kind logic */
import type { CSSProperties } from 'react';
import type { HudTextAlign } from '@rotp/hud';
import { WRAPPED_LINE_HEIGHT } from '../HudText.constants';

const wrapCss = (align: HudTextAlign = 'start', lines?: number): CSSProperties => {
  const flowed: CSSProperties = {
    display: 'block', width: '100%', overflowWrap: 'anywhere', textAlign: align, lineHeight: WRAPPED_LINE_HEIGHT,
  };
  if (lines === undefined) return flowed;
  return { ...flowed, display: '-webkit-box', WebkitBoxOrient: 'vertical', WebkitLineClamp: lines, overflow: 'hidden' };
};

export { wrapCss };
