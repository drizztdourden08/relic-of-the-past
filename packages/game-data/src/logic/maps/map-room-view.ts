/* @layer shared-game @kind logic */
import type { MapRoom } from '../../data';
import { chestViews } from './chest-views';
import { doorViews } from './door-views';
import { heldInRoom } from './held-in-room';
import { isRevealed } from './is-revealed';
import type { MapItems, MapSave } from './map-save.type';
import type { MapRoomView, PlacedMark } from './map-view.type';
import { quarterOfCell } from './quarter-of-cell';
import { quarterViews } from './quarter-views';
import { revealedRows } from './revealed-rows';
import { shapeRows } from './shape-rows';

const mapRoomView = (id: number, room: MapRoom, owned: MapItems, save: MapSave): MapRoomView => {
  const items = heldInRoom(room, owned, save.roomWord(id));
  const quarters = quarterViews(id, room, items, save);
  const isShown = ({ shows }: PlacedMark): boolean => isRevealed(shows, save);
  const isSeen = (mark: PlacedMark): boolean => quarters[quarterOfCell(mark.at)] === 'full' && isShown(mark);
  const isDark = room.dark === true && !save.isSeen('light', id);
  return {
    quarters,
    rows: shapeRows(revealedRows(room.rows, room.hidden, save), quarters, isDark),
    doors: doorViews(room, quarters, items, save),
    stairs: (room.stairs ?? []).filter((stairs) => (items.map ? isShown(stairs) : isSeen(stairs))),
    holes: (room.holes ?? []).filter(isSeen),
    warps: (room.warps ?? []).filter(isSeen),
    chests: chestViews(id, room, items, save),
  };
};

export { mapRoomView };
