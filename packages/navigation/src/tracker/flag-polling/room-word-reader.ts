/* @layer bridge-wasm @kind logic */
import { liveRoomWordReader } from '@rotp/randomizer';
import type { RoomWordSource } from '@rotp/randomizer';
import type { RoomWords } from './flag-polling.type';

const roomWordReader = (source: RoomWordSource): RoomWords => ({
  read: liveRoomWordReader(source),
});

export { roomWordReader };
