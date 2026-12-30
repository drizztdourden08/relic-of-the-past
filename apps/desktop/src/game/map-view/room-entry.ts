/* @layer renderer-lib @kind logic */
import type { HudMenuEntry } from '@rotp/hud';
import type { MapBox, MapDoorway } from '@app/compounds/HudMap';
import { raceShowsChecks } from '@app/game/race/race-shows-checks';
import { DOOR_REACH, ROOM_ENTRY } from './map-page.constants';
import type { FloorRoom, PagePlace, PageWords } from './map-page.type';

const flag = (on: boolean): number => (on ? 1 : 0);

const isLockOf = ({ kind, x, y }: MapDoorway, box: MapBox): boolean => (kind === 'small-key' || kind === 'big-key')
  && x >= box.x - DOOR_REACH && x <= box.x + box.w + DOOR_REACH && y >= box.y - DOOR_REACH && y <= box.y + box.h + DOOR_REACH;

const roomEntry = ({ id, room, view, box }: FloorRoom, doors: readonly MapDoorway[], place: PagePlace, words: PageWords): HudMenuEntry => {
  const isSeen = view.quarters.includes('full');
  const closed = (raceShowsChecks() ? view.chests : []).filter(({ opened }) => !opened);
  const count = (way: 'up' | 'down'): number => view.stairs.filter((stairs) => stairs.way === way).length;
  return {
    id: `${ROOM_ENTRY}${id}`,
    numbers: {
      on_map: 1,
      map_left: box.x, map_top: box.y, map_wide: box.w, map_tall: box.h,
      here: flag(id === place.room), seen: flag(isSeen), owned: 1,
      chests: closed.filter(({ chest }) => chest.size === 'small').length,
      big_chests: closed.filter(({ chest }) => chest.size === 'big').length,
      locked_doors: doors.filter((door) => isLockOf(door, box)).length,
      stairs_up: count('up'), stairs_down: count('down'),
    },
    texts: { name: isSeen ? words.roomName(room) : words.notSeen, text: '' },
  };
};

export { roomEntry };
