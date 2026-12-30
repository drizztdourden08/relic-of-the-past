/* @layer shared-game @kind logic */
import { POT_SECRET, potRooms } from '@rotp/game-data';
import { createRng } from '../../rng';
import { findsOfRoom } from './finds-of-room';
import type { SeedPots } from './pots.type';

const keyPotOf = (pots: SeedPots | undefined, room: number): number | null => {
  const record = potRooms().find((one) => one.room === room);
  if (record === undefined) return null;
  const rules = pots?.places[record.place];
  const finds = rules === undefined || pots === undefined ? record.pots : findsOfRoom(record, rules, createRng(`${pots.seed}:${room}`));
  const key = record.pots.find(({ secret }) => secret === POT_SECRET.key);
  if (key === undefined || key.isFixed) return null;
  return finds.find(({ secret }) => secret === POT_SECRET.key)?.position ?? null;
};

export { keyPotOf };
