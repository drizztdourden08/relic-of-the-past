/* @layer renderer-app @kind logic */
import { AREA_ROOM } from '../ChecksRoute.constants';
import type { AreaPlan, AreaPlanArgs } from '../ChecksRoute.type';

const areaPlan = ({ count, needs, width, height }: AreaPlanArgs): AreaPlan => {
  const most = Math.max(1, Math.floor((width + AREA_ROOM.gap) / (needs.width + AREA_ROOM.gap)));
  const rowsWithin = Math.max(1, Math.floor(height / needs.row));
  const columns = Math.min(most, Math.max(1, Math.ceil(count / rowsWithin)));
  return { columns, rows: Math.min(rowsWithin, Math.ceil(count / columns)) };
};

export { areaPlan };
