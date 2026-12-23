/* @layer renderer-hud @kind types */
import type { HudNoticeTiming, HudNoticeValues, HudNotices, PlacedNode, Rect } from '@rotp/hud';

interface HudNoticeProps {
  design: HudNotices;
  values: HudNoticeValues;
  timing: HudNoticeTiming;
  scale: number;
  spritesBase: string;
  streamer?: boolean;
}

interface PlacedNotice {
  nodes: PlacedNode[];
  box: Rect;
  scope: Record<string, number>;
}

export type { HudNoticeProps, PlacedNotice };
