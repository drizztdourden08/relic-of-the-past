/* @layer shared-hud @kind types */
import type { HudMenuEntry, HudMenuScope, HudWordsReader } from '../menu/menu-data.type';
import type { HudControls } from '../types/hud-controls';
import type { HudList, HudListName } from '../types/hud-interact';
import type { HudContainer, HudNode } from '../types/hud-node';
import type { Rect, Size } from '../layouts/geometry.type';

type Scope = Readonly<Record<string, number>>;

interface MenuCursor { address: string | null; list: HudListName | null; entry: string | null; root?: HudNode }

interface MenuPageRoot { root: HudContainer; level: number }

interface MeasureMenu {
  scope: HudMenuScope;
  cursor: MenuCursor;
  entriesOf: (list: HudList, level: number) => readonly HudMenuEntry[];
  pageAt: (level: number) => MenuPageRoot | null;
  slotName: (slot: number) => string;
}

interface MeasureContext {
  hearts?: number;
  filledSlots?: readonly number[];
  scope?: Scope;
  words?: HudWordsReader;
  menu?: MeasureMenu;
  controls?: HudControls;
  sizes?: Map<HudNode, Size>;
}

interface Shift { x: number; y: number }

interface NodeSlide { enter?: Shift; exit?: Shift }

interface PlacedNode {
  id: string;
  node: HudNode;
  rect: Rect;
  scale: number;
  opacity: number;
  dimmed: boolean;
  slide?: NodeSlide;
}

export type { MeasureContext, MeasureMenu, MenuCursor, MenuPageRoot, NodeSlide, PlacedNode, Scope, Shift };
