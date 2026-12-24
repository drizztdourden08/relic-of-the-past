/* @layer renderer-hud @kind types */
import type { ReactNode } from 'react';
import type { HudNoticePlace } from '@rotp/hud';

interface HudNoticeStackProps {
  place: HudNoticePlace;
  scale: number;
  children?: ReactNode;
}

interface NoticeAnchorSides {
  edge: 'top' | 'bottom';
  side: 'left' | 'right' | 'center';
}

export type { HudNoticeStackProps, NoticeAnchorSides };
