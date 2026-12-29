/* @layer shared-asset-extraction @kind logic */
import { chamberObjects } from './chamber-objects';
import {
  EMPTY_LAYERS_AFTER_THE_FIRST, LIST_END, OBJECT_HIGH_NIBBLE_FLAG, PLAIN_FLOOR, SIDE_BY_SIDE_LAYOUT, WORD_BYTES,
} from './second-cartridge-chambers.constants';
import type { PlacedObject, SideChamber } from './second-cartridge-chambers.type';

const objectBytes = ({ id, x, y }: PlacedObject): number[] => [
  x << 2 | (id & 3), y << 2 | (id >> 2 & 3), OBJECT_HIGH_NIBBLE_FLAG | id >> 4,
];

const listEnd = (): Buffer => {
  const end = Buffer.alloc(WORD_BYTES);
  end.writeUInt16LE(LIST_END);
  return end;
};

const chamberObjectStream = (chamber: SideChamber): Buffer => Buffer.concat([
  Buffer.from([PLAIN_FLOOR, SIDE_BY_SIDE_LAYOUT, ...chamberObjects(chamber).flatMap(objectBytes)]),
  listEnd(),
  ...Array.from({ length: EMPTY_LAYERS_AFTER_THE_FIRST }, listEnd),
]);

export { chamberObjectStream };
