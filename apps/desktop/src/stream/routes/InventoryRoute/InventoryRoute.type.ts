/* @layer renderer-app @kind types */
import type { RefObject } from 'react';

interface InventoryCell {
  id: string;
  art: string;
  isHeld: boolean;
}

interface GridRoom {
  count: number;
  width: number;
  height: number;
}

interface GridPlan {
  columns: number;
  cell: number;
  gap: number;
}

interface RoomSize {
  roomRef: RefObject<HTMLElement | null>;
  width: number;
  height: number;
}

export type { GridPlan, GridRoom, InventoryCell, RoomSize };
