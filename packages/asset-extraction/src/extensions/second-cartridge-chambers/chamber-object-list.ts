/* @layer shared-asset-extraction @kind logic */
import type { GbaRoomObjectList } from '../../sources/gba-alttp';
import { chamberObjects } from './chamber-objects';
import { OBJECT_SUBTYPE, PLAIN_FLOOR, SIDE_BY_SIDE_LAYOUT } from './second-cartridge-chambers.constants';
import type { SideChamber } from './second-cartridge-chambers.type';

const chamberObjectList = (chamber: SideChamber): GbaRoomObjectList => ({
  floor: PLAIN_FLOOR,
  layout: SIDE_BY_SIDE_LAYOUT,
  objects: chamberObjects(chamber).map(object => ({ ...object, layer: 0, subtype: OBJECT_SUBTYPE })),
});

export { chamberObjectList };
