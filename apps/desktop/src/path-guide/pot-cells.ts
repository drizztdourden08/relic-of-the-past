/* @layer renderer-lib @kind logic */
import { getCheck } from '@rotp/game-data';
import type { CheckId } from '@rotp/game-data';
import { keyPotOf } from '@rotp/randomizer';
import { getSessionState } from '@app/game/randomizer-client';
import { BESIDE_POT, FLOOR_CELLS, ROW_CELLS } from './pot-cells.constants';

const potCells = (target: string): number[] => {
  const { kind, gameId } = getCheck(target as CheckId);
  if (kind !== 'keyDrop' || gameId.roomId === undefined) return [];
  const pot = keyPotOf(getSessionState().placement?.pots, gameId.roomId);
  if (pot === null) return [];
  const cell = pot >> 1;
  const floor = cell - cell % FLOOR_CELLS;
  const row = Math.floor((cell - floor) / ROW_CELLS);
  const col = cell % ROW_CELLS;
  return BESIDE_POT.map((side) => ({ row: row + side.row, col: col + side.col }))
    .filter((spot) => spot.row >= 0 && spot.row < ROW_CELLS && spot.col >= 0 && spot.col < ROW_CELLS)
    .map((spot) => floor + spot.row * ROW_CELLS + spot.col);
};

export { potCells };
