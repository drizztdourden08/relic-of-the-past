/* @layer renderer-hud @kind constants */
import type { HudNoticeAnchor } from '@rotp/hud';
import type { NoticeAnchorSides } from './HudNoticeStack.type';

const ANCHOR_SIDES: Readonly<Record<HudNoticeAnchor, NoticeAnchorSides>> = {
  'top-left': { edge: 'top', side: 'left' },
  top: { edge: 'top', side: 'center' },
  'top-right': { edge: 'top', side: 'right' },
  'bottom-left': { edge: 'bottom', side: 'left' },
  bottom: { edge: 'bottom', side: 'center' },
  'bottom-right': { edge: 'bottom', side: 'right' },
};

const SIDE_ALIGN = { left: 'flex-start', right: 'flex-end', center: 'center' } as const;

const DEFAULT_NOTICE_GAP = 2;

const DEFAULT_NOTICE_INSET = 6;

export { ANCHOR_SIDES, DEFAULT_NOTICE_GAP, DEFAULT_NOTICE_INSET, SIDE_ALIGN };
