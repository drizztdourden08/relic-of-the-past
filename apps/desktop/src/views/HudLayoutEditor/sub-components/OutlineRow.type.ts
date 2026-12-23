/* @layer renderer-components @kind types */
import type { KeyboardEvent as ReactKeyboardEvent, PointerEvent as ReactPointerEvent } from 'react';
import type { DropZone } from '@app/hud-layout-editing/drop-intent';
import type { NodeMarks } from '@app/hud-layout-editing/node-marks';
import type { OutlineRowModel } from './OutlinePanel.type';

interface OutlineRowState {
  selected: boolean;
  dragging: boolean;
  dropZone: DropZone | null;
  springing: boolean;
  shaking: boolean;
}

interface OutlineRowActions {
  onSelect: (id: string) => void;
  onToggleCollapse: (id: string) => void;
  onRemove: (id: string) => void;
  onDragStart: (event: ReactPointerEvent, id: string) => void;
  onKeyDown: (id: string, event: ReactKeyboardEvent) => void;
  onOpenMenu: (id: string) => void;
}

interface OutlineRowProps {
  row: OutlineRowModel;
  title: string;
  state: OutlineRowState;
  marks: NodeMarks;
  missingSlots: readonly number[];
  rowRef?: (element: HTMLElement | null) => void;
  actions: OutlineRowActions;
}

export type { OutlineRowProps, OutlineRowState };
