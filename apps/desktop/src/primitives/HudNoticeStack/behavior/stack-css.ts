/* @layer renderer-hud @kind logic */
import { resolveValue } from '@rotp/hud';
import { ANCHOR_SIDES, DEFAULT_NOTICE_GAP, DEFAULT_NOTICE_INSET, SIDE_ALIGN } from '../HudNoticeStack.constants';
import type { CSSProperties } from 'react';
import type { HudNoticePlace } from '@rotp/hud';
import type { NoticeAnchorSides } from '../HudNoticeStack.type';

const acrossCss = (side: NoticeAnchorSides['side'], inset: number): CSSProperties => {
  if (side === 'center') return { left: '50%', transform: 'translateX(-50%)' };
  return side === 'left' ? { left: inset } : { right: inset };
};

const stackCss = (place: HudNoticePlace, scale: number): CSSProperties => {
  const { edge, side } = ANCHOR_SIDES[place.anchor];
  const across = resolveValue(place.insetX ?? DEFAULT_NOTICE_INSET, {}) * scale;
  const down = resolveValue(place.insetY ?? DEFAULT_NOTICE_INSET, {}) * scale;
  return {
    position: 'absolute',
    display: 'flex',
    flexDirection: place.stack === 'up' ? 'column-reverse' : 'column',
    alignItems: SIDE_ALIGN[side],
    gap: (place.gap ?? DEFAULT_NOTICE_GAP) * scale,
    ...(edge === 'top' ? { top: down } : { bottom: down }),
    ...acrossCss(side, across),
  };
};

export { stackCss };
