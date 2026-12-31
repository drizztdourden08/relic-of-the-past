/* @layer renderer-app @kind types */
import type { PlacedRoom } from '@rotp/mods';

interface GivenRooms {
  rooms: readonly PlacedRoom[];
  taken: readonly number[];
}

export type { GivenRooms };
