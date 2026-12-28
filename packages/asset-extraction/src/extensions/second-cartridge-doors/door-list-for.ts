/* @layer shared-asset-extraction @kind logic */
import { DOOR_LIST_END, DOOR_PLACE_MASK, DOOR_TYPE_SHIFT, SLOT_DOOR_TYPE } from './second-cartridge-doors.constants';
import { EXTRA_DUNGEON_DOORS } from './extra-dungeon-doors.constants';
import { staysInDungeon } from './stays-in-dungeon';

const doorListFor = (roomId: number, cartridgeDoors: readonly number[]): Buffer => {
  const slotDoorPlaces = new Set(
    cartridgeDoors.filter(word => word >>> DOOR_TYPE_SHIFT === SLOT_DOOR_TYPE).map(word => word & DOOR_PLACE_MASK),
  );
  const kept = (EXTRA_DUNGEON_DOORS[roomId] ?? cartridgeDoors)
    .filter(word => slotDoorPlaces.has(word & DOOR_PLACE_MASK) || staysInDungeon(roomId, word));
  const words = [...kept, DOOR_LIST_END];
  const result = Buffer.alloc(words.length * 2);
  words.forEach((word, index) => result.writeUInt16LE(word, index * 2));
  return result;
};

export { doorListFor };
