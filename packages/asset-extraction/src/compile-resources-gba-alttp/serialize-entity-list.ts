/* @layer shared-asset-extraction @kind logic */
import type { DungeonEntityRecord, DungeonRoomRecord } from '../dungeon/model';
import { HOSTED_SPRITE_TYPES } from '../sources/gba-alttp';
import { BASE_ENTITY_TYPE_COUNT, ENTITY_TYPE_BYTE, GATEKEEPER_ENGINE_TYPE } from './compile-resources-gba-alttp.constants';

const reachesTheCore = (type: number): boolean => type < BASE_ENTITY_TYPE_COUNT || HOSTED_SPRITE_TYPES.includes(type);

const engineRecord = (entity: DungeonEntityRecord, gatekeeperType: number): Buffer | null => {
  const record = Buffer.from(entity.nativeBytes);
  if (entity.type === gatekeeperType) record[ENTITY_TYPE_BYTE] = GATEKEEPER_ENGINE_TYPE;
  else if (!reachesTheCore(entity.type)) return null;
  return record;
};

const serializeEntityList = (room: DungeonRoomRecord, gatekeeperType: number): Buffer => Buffer.concat([
  Buffer.from([room.entitySortMode]),
  ...room.entities.flatMap(entity => engineRecord(entity, gatekeeperType) ?? []),
  Buffer.from([0xff]),
]);

export { serializeEntityList };
