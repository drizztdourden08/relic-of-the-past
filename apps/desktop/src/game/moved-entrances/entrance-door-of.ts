/* @layer bridge-wasm @kind logic */
import { ENTRANCE_DOORS } from '@rotp/randomizer';
import type { EntranceDoor, EntranceId } from '@rotp/randomizer';

const entranceDoorOf = (id: EntranceId): Pick<EntranceDoor, 'area' | 'entrance' | 'room' | 'spot'> => {
  const door = ENTRANCE_DOORS.find((each) => each.id === id);
  if (door === undefined) throw new Error(`no entrance is called ${id}`);
  const { entrance, area, room, spot } = door;
  return { entrance, area, room, spot };
};

export { entranceDoorOf };
