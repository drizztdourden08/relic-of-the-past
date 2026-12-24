/* @layer renderer-components @kind types */
import type { HudLayout } from '@rotp/hud';
import type { LayoutChange } from '../layout-roots';

interface ScreenMenusInput {
  layout: HudLayout;
  apply: (change: LayoutChange) => void;
  open: (key: string) => void;
}

export type { ScreenMenusInput };
