/* @layer bridge-wasm @kind state */
import type { FloorBelow } from './empty-hole/hole-renderer';
import type { RoomBeside } from './room-beside.type';

const fluidNow: { parts: number; lands: readonly number[]; rooms: readonly RoomBeside[]; below: FloorBelow | null; isCovered: boolean; zoom: number | null } = { parts: 0, lands: [], rooms: [], below: null, isCovered: false, zoom: null };

export { fluidNow };
