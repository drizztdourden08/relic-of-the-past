/* @layer renderer-app @kind logic */
import { GAP_SHARE } from '../InventoryRoute.constants';
import type { GridPlan, GridRoom } from '../InventoryRoute.type';

const planFor = (columns: number, { count, width, height }: GridRoom): GridPlan => {
  const rows = Math.ceil(count / columns);
  const cellIn = (room: number, cells: number): number => room / (cells + (cells + 1) * GAP_SHARE);
  const cell = Math.max(1, Math.floor(Math.min(cellIn(width, columns), cellIn(height, rows))));
  return { columns, cell, gap: Math.floor(cell * GAP_SHARE) };
};

const gridPlan = (room: GridRoom, asked: number): GridPlan => {
  if (asked > 0) return planFor(asked, room);
  const plans = Array.from({ length: Math.max(1, room.count) }, (_, index) => planFor(index + 1, room));
  return plans.reduce((best, plan) => (plan.cell > best.cell ? plan : best));
};

export { gridPlan };
