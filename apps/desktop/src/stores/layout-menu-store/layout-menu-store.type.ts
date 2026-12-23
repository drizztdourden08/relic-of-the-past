/* @layer renderer-stores @kind types */
import type { HudLayout } from '@rotp/hud';

interface LayoutMenuStore {
  quickOpen: boolean;
  failed: HudLayout | null;
  setQuickOpen: (open: boolean) => void;
  setFailed: (layout: HudLayout) => void;
}

export type { LayoutMenuStore };
