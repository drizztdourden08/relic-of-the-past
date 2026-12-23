/* @layer renderer-components @kind types */
import type { HudLayout } from '@rotp/hud';

interface PresetBarProps {
  layouts: readonly HudLayout[];
  draft: HudLayout;
  busy: boolean;
  onOpen: (layout: HudLayout) => void;
  onRename: (layout: HudLayout) => void;
  onDelete: (layout: HudLayout) => void;
}

export type { PresetBarProps };
