/* @layer renderer-app @kind types */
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

export type { GridPlan, GridRoom, InventoryCell };
