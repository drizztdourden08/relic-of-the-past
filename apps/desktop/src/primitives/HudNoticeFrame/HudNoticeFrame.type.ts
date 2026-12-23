/* @layer renderer-hud @kind types */
import type { ReactNode } from 'react';
import type { HudNoticeTiming } from '@rotp/hud';

interface HudNoticeFrameProps {
  width: number;
  height: number;
  scale: number;
  timing: HudNoticeTiming;
  children?: ReactNode;
}

export type { HudNoticeFrameProps };
