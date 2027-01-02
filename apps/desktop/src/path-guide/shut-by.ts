/* @layer renderer-lib @kind logic */
import type { PathLeg, PathShut, PathSpot } from './path-guide.type';
import { DOOR_TAGS, FLOOR_SWITCHES, ROOM_FLOOR, ROOM_ROW, SWITCH_TAGS } from './path-room.constants';
import type { PathRoom } from './path-room.type';
import { quarterOf } from './quarter-of';
import { standsRaised } from './stands-raised';

const showsSwitch = ({ tiles, tags }: PathRoom, here: PathSpot): boolean =>
  tags.some((tag) => SWITCH_TAGS.has(tag)) && tiles.some((tile, at) => {
    const cell = at % ROOM_FLOOR;
    return FLOOR_SWITCHES.has(tile) && quarterOf({ row: Math.floor(cell / ROOM_ROW), column: cell % ROOM_ROW }) === quarterOf(here);
  });

const shutBy = ({ cells, workAt, isRoomDoor }: PathLeg, room: PathRoom | null): PathShut | null => {
  const [here] = cells;
  if (workAt === null || !room || !here) return null;
  if (cells.slice(Math.max(0, workAt - 1), workAt + 2).some((spot) => standsRaised(room, spot))) return 'pegs';
  if (!isRoomDoor || !room.tags.some((tag) => DOOR_TAGS.has(tag))) return null;
  return showsSwitch(room, here) ? 'switch' : 'room';
};

export { shutBy };
