/* @layer shared-asset-extraction @kind logic */
import type { GbaRoomObjectList } from '../sources/gba-alttp';
import { OBJECT_LAYER_SHIFT } from './compile-resources-gba-alttp.constants';

const serializeRoomObjects = ({ floor, layout, objects }: GbaRoomObjectList): Buffer => Buffer.from([
  floor,
  layout,
  ...objects.flatMap(({ layer, subtype, id, x, y }) => [(layer << OBJECT_LAYER_SHIFT) | subtype, id, x, y]),
]);

export { serializeRoomObjects };
