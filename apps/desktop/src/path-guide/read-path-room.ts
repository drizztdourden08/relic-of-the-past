/* @layer renderer-lib @kind logic */
import { readPathRoomSecret, readPathRoomTiles } from '@rotp/game-core';
import type { EmscriptenModule } from '@rotp/game-core';
import type { PathRoom } from './path-room.type';

const readPathRoom = (core: EmscriptenModule): PathRoom | null => {
  const tiles = readPathRoomTiles(core);
  return tiles && { tiles, tags: readPathRoomSecret(core)?.tags ?? [] };
};

export { readPathRoom };
