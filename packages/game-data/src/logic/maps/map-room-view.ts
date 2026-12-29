/* @layer shared-game @kind logic */
import type { MapCell, MapRoom, RevealRule } from '../../data';
import { chestViews } from './chest-views';
import { doorViews } from './door-views';
import { isRevealed } from './is-revealed';
import type { MapItems, MapSave } from './map-save.type';
import type { MapRoomView } from './map-view.type';
import { quarterOfCell } from './quarter-of-cell';
import { quarterViews } from './quarter-views';
import { revealedRows } from './revealed-rows';
import { shapeRows } from './shape-rows';

interface Mark {
  at: MapCell;
  shows?: RevealRule;
}

const mapRoomView = (id: number, room: MapRoom, items: MapItems, save: MapSave): MapRoomView => {
  const quarters = quarterViews(id, room, items, save);
  const isShown = ({ shows }: Mark): boolean => isRevealed(shows, save);
  const isSeen = (mark: Mark): boolean => quarters[quarterOfCell(mark.at)] === 'full' && isShown(mark);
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
