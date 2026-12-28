/* @layer shared-storage @kind logic */
import type { TargetCell } from '@rotp/game-data';
import type { CellArt, CellRows } from './build-table.type';
import { planarCell } from './planar-cell';
import { tableSlotOf } from './table-slot-of';

const rowsOfCell = ({ source, also = [] }: TargetCell, { pixels: drawn, game, target }: CellArt): CellRows => {
  const pixels = planarCell(drawn);
  const places = [source, ...also];
  const moving = places.find((place) => place.from === 'streamed');
  return {
    cells: places.flatMap((place) => {
      const slot = tableSlotOf(place);
      return slot ? [{ target, ...slot, pixels }] : [];
    }),
    streamed: moving && game ? [{ target, shown: planarCell(game), pixels, notInScenes: moving.playerHasIt === true }] : [],
  };
};

export { rowsOfCell };
