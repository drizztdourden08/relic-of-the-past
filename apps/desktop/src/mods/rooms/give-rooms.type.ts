/* @layer renderer-app @kind types */
import type { EmscriptenModule } from '@rotp/game-core';
import type { PlacedRoom } from '@rotp/mods';

interface GivenRooms {
  rooms: readonly PlacedRoom[];
  taken: Readonly<Record<string, number>>;
}

interface HeldTables {
  module: EmscriptenModule | null;
  given: string;
  indexes: readonly number[];
  entrances: Readonly<Record<string, number>>;
}

export type { GivenRooms, HeldTables };
