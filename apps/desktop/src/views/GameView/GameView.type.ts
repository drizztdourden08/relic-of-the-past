/* @layer renderer-app @kind types */
import type { CSSProperties } from 'react';
import type { HudContainer, HudLayout } from '@rotp/hud';

interface StreamerPanel {
  layout: HudLayout;
  panel: HudContainer | undefined;
  style: CSSProperties | undefined;
  onWidth: (width: number) => void;
}

export type { StreamerPanel };
