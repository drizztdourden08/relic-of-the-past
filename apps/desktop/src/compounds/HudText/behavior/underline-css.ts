/* @layer renderer-hud @kind logic */
import type { CSSProperties } from 'react';
import { resolveValue } from '@rotp/hud';
import type { HudTextStroke } from '@rotp/hud';
import { UNDERLINE_GAP, UNDERLINE_ROOM } from '../HudText.constants';
import type { UnderlineRoom } from '../HudText.type';
import { flatColor } from './flat-color';

const underlineCss = (
  { width, color }: HudTextStroke, scope: Readonly<Record<string, number>>, { scale, isWrapped }: UnderlineRoom,
): CSSProperties => {
  const thick = resolveValue(width, scope) * scale;
  if (thick <= 0) return {};
  return {
    textDecorationLine: 'underline',
    textDecorationColor: flatColor(color),
    textDecorationThickness: thick,
    textDecorationSkipInk: 'none',
    textUnderlineOffset: UNDERLINE_GAP,
    ...(isWrapped ? { paddingBottom: UNDERLINE_ROOM } : {}),
  };
};

export { underlineCss };
