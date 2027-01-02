/* @layer renderer-app @kind logic */
import type { DoorMove } from '@rotp/navigation';
import { ENTRANCE_DOORS } from '@rotp/randomizer';
import type { EntranceId } from '@rotp/randomizer';
import { entranceDoorOf, entrancesNow } from '@app/game/moved-entrances';

const placeOf = (id: EntranceId): DoorMove['door'] => {
  const door = ENTRANCE_DOORS.find((each) => each.id === id);
  return { ...entranceDoorOf(id), ...(door !== undefined && 'screenId' in door ? { screenId: door.screenId } : {}) };
};

const doorMovesNow = (): DoorMove[] => entrancesNow.known().map(({ door, leadsTo, isUnknown }) => (
  { door: placeOf(door), leadsTo: placeOf(leadsTo), isUnused: isUnknown === true }));

export { doorMovesNow };
