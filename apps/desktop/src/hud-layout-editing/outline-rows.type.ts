/* @layer renderer-components @kind types */
import type { ModernSlot } from '@rotp/game-data';
import type { HudLayout, HudNode } from '@rotp/hud';
import type { OutlineRowModel } from '@app/views/HudLayoutEditor/sub-components/OutlinePanel.type';

interface OutlineRowsInput {
  doc: HudLayout;
  slots: readonly ModernSlot[] | undefined;
  collapsedNodeIds: ReadonlySet<string>;
}

interface OutlineRows {
  rows: readonly OutlineRowModel[];
  titleOf: (node: HudNode) => string;
  query: string;
  setQuery: (query: string) => void;
}

export type { OutlineRows, OutlineRowsInput };
