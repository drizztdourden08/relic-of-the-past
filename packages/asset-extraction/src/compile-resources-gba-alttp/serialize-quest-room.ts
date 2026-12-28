/* @layer shared-asset-extraction @kind logic */
import type { GbaQuestRoom } from '../sources/gba-alttp';
import { BASE_ENTITY_TYPE_COUNT, ENTITY_TYPE_BYTE, GATEKEEPER_ENGINE_TYPE } from './compile-resources-gba-alttp.constants';

const engineRecord = (native: Buffer, hostedTypes: number[]): Buffer | null => {
  const record = Buffer.from(native);
  const type = record.readUInt8(ENTITY_TYPE_BYTE);
  if (hostedTypes.includes(type)) record[ENTITY_TYPE_BYTE] = GATEKEEPER_ENGINE_TYPE;
  else if (type >= BASE_ENTITY_TYPE_COUNT) return null;
  return record;
};

const serializeQuestRoom = (room: GbaQuestRoom): Buffer => Buffer.concat([
  Buffer.from([room.sortMode]),
  ...room.records.flatMap(record => engineRecord(record, room.hostedTypes) ?? []),
  Buffer.from([0xff]),
]);

export { serializeQuestRoom };
