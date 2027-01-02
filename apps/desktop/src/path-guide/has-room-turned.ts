/* @layer renderer-lib @kind logic */
import { readPathRoomTiles } from '@rotp/game-core';
import type { EmscriptenModule } from '@rotp/game-core';
import type { PathRoom } from './path-room.type';

const hasRoomTurned = (core: EmscriptenModule, { tiles: before }: PathRoom): boolean =>
  readPathRoomTiles(core)?.some((tile, at) => tile !== before[at]) === true;

export { hasRoomTurned };
