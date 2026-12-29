/* @layer shared-game @kind logic */
import type { MapDoor, MapRoom } from '../../data';
import { isRevealed } from './is-revealed';
import type { MapItems, MapSave } from './map-save.type';
import type { DoorView, QuarterViews } from './map-view.type';
import { quarterOfCell } from './quarter-of-cell';

const isLocked = (door: MapDoor): boolean => door.kind === 'small-key' || door.kind === 'big-key';

const doorViews = (room: MapRoom, views: QuarterViews, items: MapItems, save: MapSave): readonly DoorView[] =>
  room.doors.flatMap((door) => {
    const isSeen = views[quarterOfCell(door.at)] === 'full';
    const kindKnown = isSeen || (items.compass && isLocked(door)) || door.kind === 'open' || door.kind === 'exit';
    if (!isRevealed(door.shows, save) || !(isSeen || items.map || (items.compass && isLocked(door)))) return [];
    return [{ door, kindKnown, standsOut: kindKnown && door.kind === 'big-key' && items.bigKey }];
  });

export { doorViews };
