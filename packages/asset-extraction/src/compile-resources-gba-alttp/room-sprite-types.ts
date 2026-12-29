/* @layer shared-asset-extraction @kind logic */
import type { DungeonRoomRecord } from '../dungeon/model';
import { BASE_ENTITY_TYPE_COUNT } from './compile-resources-gba-alttp.constants';

const roomSpriteTypes = (rooms: readonly DungeonRoomRecord[]): number[] => {
  const types = rooms.flatMap(room => room.entities)
    .filter(entity => entity.kind === 'entity' && entity.type < BASE_ENTITY_TYPE_COUNT)
    .map(entity => entity.type);
  return [...new Set(types)].sort((left, right) => left - right);
};

export { roomSpriteTypes };
