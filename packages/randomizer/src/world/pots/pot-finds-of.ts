/* @layer shared-game @kind logic */
import { potRooms } from '@rotp/game-data';
import { createRng } from '../../rng';
import { findsOfRoom } from './finds-of-room';
import type { RoomFinds, SeedPots } from './pots.type';

const potFindsOf = (pots: SeedPots | undefined): readonly RoomFinds[] => (pots === undefined ? [] : potRooms().flatMap((record) => {
  const rules = pots.places[record.place];
  if (rules === undefined) return [];
  return [{ room: record.room, finds: findsOfRoom(record, rules, createRng(`${pots.seed}:${record.room}`)) }];
}));

export { potFindsOf };
