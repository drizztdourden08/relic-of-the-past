/* @layer renderer-hud @kind types */
import type { HudQuickMenu, HudQuickState, PlacedNode } from '@rotp/hud';
import type { QuickRelay } from '../QuickMenuLayer.type';

interface QuickDrawingInput {
  quick: HudQuickMenu;
  state: HudQuickState;
  placed: readonly PlacedNode[];
  send: QuickRelay['send'];
}

export type { QuickDrawingInput };
