/* @layer renderer-app @kind logic */
import type { RuleRooms } from '@rotp/mod-rules';
import { roomKeyOf } from '@rotp/mods';
import { heldTables } from './held-tables';

const roomsOfMod = (modId: string): RuleRooms => {
  const start = roomKeyOf(modId, '');
  return Object.fromEntries(Object.entries(heldTables.entrances).filter(([key]) => key.startsWith(start)).map(([key, entrance]) => [key.slice(start.length), entrance]));
};

export { roomsOfMod };
