/* @layer renderer-app @kind logic */
import { wasmGetMapMemory } from '@rotp/game-core';
import { ARENA_ROOMS } from './arena-rooms.constants';
import type { ArenaId } from './arena-names.type';

const hasMetBoss = (arena: ArenaId): boolean => {
  const { room, quarters } = ARENA_ROOMS[arena];
  return ((wasmGetMapMemory()?.save.roomWord(room) ?? 0) & quarters) !== 0;
};

export { hasMetBoss };
