/* @layer renderer-app @kind types */
import type { RefObject } from 'react';
import type { HudContainer, HudLayout } from '@rotp/hud';

interface StreamerPanel {
  rootRef: RefObject<HTMLDivElement | null>;
  layout: HudLayout;
  panel: HudContainer | undefined;
  onWidth: (width: number) => void;
}

export type { StreamerPanel };
