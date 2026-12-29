/* @layer renderer-hud @kind types */
import type { OrientationLayout } from '@rotp/features';
import type { ModernSlot } from '@rotp/game-data';
import type { Rect, Size } from '@rotp/hud';
import type { ScreenBox } from '@rotp/input-mapping';

interface ActiveTouchLayout { layout: OrientationLayout; box: ScreenBox }

interface TouchFrame extends ActiveTouchLayout {
  picture: Rect;
  scale: number;
  view: Size;
  insets: { top: number; right: number; bottom: number; left: number };
}

interface TouchPlaceInput extends TouchFrame { slots: readonly ModernSlot[] }

export type { ActiveTouchLayout, TouchFrame, TouchPlaceInput };
