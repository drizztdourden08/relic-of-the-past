/* @layer shared-hud @kind types */
import type { PlacedNode } from '../engine/engine.type';
import type { Rect, Size } from '../layouts/geometry.type';
import type { HudControls } from '../types/hud-controls';
import type { HudMenu, HudQuickMenu } from '../types/hud-menu';
import type { HudMenuData, HudWordsReader } from './menu-data.type';

interface HudMenuSource {
  menu: HudMenu;
  data: HudMenuData;
  focused: string | null;
  words?: HudWordsReader;
  panel?: string | null;
}

interface HudMenuFocusable { id: string; rect: Rect; start: boolean }

interface HudMenuElsewhere { id: string; panel: string | null }

interface HudMenuView extends HudMenuSource {
  focusables: readonly HudMenuFocusable[];
  elsewhere?: readonly HudMenuElsewhere[];
}

interface HudMenuLayoutInput {
  data: HudMenuData;
  size: Size;
  words?: HudWordsReader;
  filledSlots?: readonly number[];
  controls?: HudControls;
}

interface HudMenuFrame { placed: PlacedNode[]; view: HudMenuView }

interface HudQuickSource { quick: HudQuickMenu; data: HudMenuData; words?: HudWordsReader }

export type { HudMenuElsewhere, HudMenuFocusable, HudMenuFrame, HudMenuLayoutInput, HudMenuSource, HudMenuView, HudQuickSource };
