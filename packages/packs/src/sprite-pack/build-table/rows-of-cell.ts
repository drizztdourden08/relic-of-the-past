/* @layer shared-storage @kind logic */
import type { TargetCell } from '@rotp/game-data';
import type { CellArt, CellRows } from './build-table.type';
import { planarCell } from './planar-cell';
import { tableSlotOf } from './table-slot-of';

const rowsOfCell = ({ source, also = [] }: TargetCell, { pixels: drawn, game, target }: CellArt): CellRows => {
  const pixels = planarCell(drawn);
  const places = [source, ...also];
  const streamed = game !== null && places.some(({ from }) => from === 'streamed');
  return {
    cells: places.flatMap((place) => {
      const slot = tableSlotOf(place);
      return slot ? [{ target, ...slot, pixels }] : [];
    }),
    streamed: streamed ? [{ target, shown: planarCell(game), pixels }] : [],
  };
};

export { rowsOfCell };
