/* @layer renderer-components @kind types */
import type { Text } from '@drizztdourden08/brock-core/i18n';
import type { ModernSlot } from '@rotp/game-data';
import type { DropIntent, DropZone } from '@app/hud-layout-editing/drop-intent';
import type { PartNodeActions } from '@app/hud-layout-editing/part-tools';
import type { HudLayout, HudNode } from '@rotp/hud';

interface OutlineRowModel {
  node: HudNode;
  depth: number;
  cell?: string;
  locked?: Text;
  isScreen?: boolean;
  hasChildren: boolean;
  collapsed: boolean;
}

interface OutlinePanelProps {
  doc: HudLayout;
  selectedId: string | null;
  slotNumbers: readonly number[];
  slots?: readonly ModernSlot[];
  onSelect: (id: string) => void;
  onRemove: (id: string) => void;
  onDuplicate?: (id: string) => void;
  parts: PartNodeActions;
  onDrop: (ids: readonly string[], intent: DropIntent) => void;
}

interface DropPreview { rowId: string; zone: DropZone; intent: DropIntent }

export type { DropPreview, OutlinePanelProps, OutlineRowModel };
