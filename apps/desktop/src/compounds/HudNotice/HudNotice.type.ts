/* @layer renderer-hud @kind types */
import type { HudNoticeTiming, HudNoticeValues, HudNotices, HudWordsReader, PlacedNode, Rect } from '@rotp/hud';

interface HudNoticeProps {
  design: HudNotices;
  values: HudNoticeValues;
  timing: HudNoticeTiming;
  scale: number;
  spritesBase: string;
  streamer?: boolean;
  words?: HudWordsReader;
}

interface NoticeSetting {
  streamer: boolean;
  words?: HudWordsReader;
}

interface PlacedNotice {
  nodes: PlacedNode[];
  box: Rect;
  scope: Record<string, number>;
}

export type { HudNoticeProps, NoticeSetting, PlacedNotice };
