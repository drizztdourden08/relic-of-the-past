/* @layer renderer-components @kind types */
import type { HudLayout } from '@rotp/hud';
import type { LayoutShelf } from './layout-draft.type';

interface ShelfEditsInput {
  shelf: LayoutShelf;
  origin: HudLayout | null;
  setOrigin: (layout: HudLayout) => void;
  open: (layout: HudLayout) => void;
  settle: (edit: (doc: HudLayout) => HudLayout) => void;
}

export type { ShelfEditsInput };
