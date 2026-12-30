/* @layer bridge-wasm @kind logic */
import { ENTRANCE_DOORS } from '@rotp/randomizer';
import type { EntranceDoor, EntranceId } from '@rotp/randomizer';

const DOOR_OF = new Map(ENTRANCE_DOORS.map((door) => [door.id, door]));

const entranceDoorOf = (id: EntranceId): Pick<EntranceDoor, 'area' | 'entrance' | 'room'> => {
  const door = DOOR_OF.get(id);
  if (door === undefined) throw new Error(`no entrance is called ${id}`);
  const { entrance, area, room } = door;
  return { entrance, area, room };
};

export { entranceDoorOf };
