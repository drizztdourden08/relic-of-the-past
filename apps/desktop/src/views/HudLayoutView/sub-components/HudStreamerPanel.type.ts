/* @layer renderer-hud @kind types */
import type { HudContainer, HudLayout } from '@rotp/hud';

interface HudStreamerPanelProps {
  layout: HudLayout;
  panel: HudContainer;
  onWidth: (width: number) => void;
}

export type { HudStreamerPanelProps };
