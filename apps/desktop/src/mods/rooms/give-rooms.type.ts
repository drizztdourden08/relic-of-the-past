/* @layer renderer-app @kind types */
import type { PlacedRoom } from '@rotp/mods';

interface GivenRooms {
  rooms: readonly PlacedRoom[];
  taken: Readonly<Record<string, number>>;
}

interface HeldTables {
  indexes: readonly number[];
  entrances: Readonly<Record<string, number>>;
}

export type { GivenRooms, HeldTables };
