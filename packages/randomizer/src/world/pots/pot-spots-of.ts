/* @layer shared-game @kind logic */
import { POT_SECRET, all, potRooms } from '@rotp/game-data';
import type { PotRoom } from '@rotp/game-data';
import { CELL_PX, FLOOR_CELLS, ROW_CELLS } from './pot-spots.constants';
import { potFindsOf } from './pot-finds-of';
import type { CheckSpot, PotFind, SeedPots } from './pots.type';

const keyIn = (finds: readonly PotFind[]): number | null => finds.find(({ secret }) => secret === POT_SECRET.key)?.position ?? null;

const spotOf = (room: number, position: number): CheckSpot => {
  const cell = position >> 1;
  const inFloor = cell % FLOOR_CELLS;
  return { room, x: inFloor % ROW_CELLS * CELL_PX, y: Math.floor(inFloor / ROW_CELLS) * CELL_PX, floor: cell >= FLOOR_CELLS ? 1 : 0 };
};

const hasKeyPot = ({ pots }: PotRoom): boolean => pots.some(({ secret, isFixed }) => secret === POT_SECRET.key && !isFixed);

const potSpotsOf = (seedPots: SeedPots | undefined): Readonly<Record<string, CheckSpot>> => {
  const drawn = new Map(potFindsOf(seedPots).map(({ room, finds }) => [room, finds]));
  const spots = potRooms().filter(hasKeyPot).flatMap(({ room, pots }) => {
    const position = keyIn(drawn.get(room) ?? pots);
    const check = all('check').find(({ kind, gameId }) => kind === 'keyDrop' && gameId.roomId === room);
    return position === null || check === undefined ? [] : [[check.id, spotOf(room, position)] as const];
  });
  return Object.fromEntries(spots);
};

export { potSpotsOf };
