/* @layer shared-game @kind logic */
import type { MapDoor, MapRoom } from '../../data';
import { isRevealed } from './is-revealed';
import type { MapItems, MapSave } from './map-save.type';
import type { DoorView, QuarterViews } from './map-view.type';
import { quarterOfCell } from './quarter-of-cell';

const isLocked = ({ kind }: MapDoor): boolean => kind === 'small-key' || kind === 'big-key';

const isPlain = ({ kind }: MapDoor): boolean => kind === 'open' || kind === 'exit';

const doorView = (door: MapDoor, isSeen: boolean, items: MapItems): DoorView | null => {
  const isLockShown = items.compass && isLocked(door);
  if (!isSeen && !items.map && !isLockShown) return null;
  const kindKnown = isSeen || isLockShown || isPlain(door);
  return { door, kindKnown, standsOut: kindKnown && door.kind === 'big-key' && items.bigKey };
};

const doorViews = (room: MapRoom, views: QuarterViews, items: MapItems, save: MapSave): readonly DoorView[] =>
  room.doors
    .filter(({ shows }) => isRevealed(shows, save))
    .map((door) => doorView(door, views[quarterOfCell(door.at)] === 'full', items))
    .filter((view) => view !== null);

export { doorViews };
