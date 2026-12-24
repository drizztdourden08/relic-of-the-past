/* @layer renderer-components @kind types */
import type { PlacedNode } from '@rotp/hud';
import type { PointerEvent as ReactPointerEvent } from 'react';

interface StageSelectionProps {
  nodes: readonly PlacedNode[];
  scale: number;
  selectedId: string | null;
  draggingId: string | null;
  onSelect: (id: string) => void;
  onDragStart: (event: ReactPointerEvent, id: string) => void;
}

export type { StageSelectionProps };
