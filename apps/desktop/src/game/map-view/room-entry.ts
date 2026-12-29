/* @layer renderer-lib @kind logic */
import type { HudMenuEntry } from '@rotp/hud';
import { isLocked } from './door-lock';
import { ROOM_ENTRY } from './map-page.constants';
import type { FloorRoom, PagePlace, PageWords } from './map-page.type';

const flag = (on: boolean): number => (on ? 1 : 0);

const roomEntry = ({ id, room, view, box }: FloorRoom, word: number, place: PagePlace, words: PageWords): HudMenuEntry => {
  const isSeen = view.quarters.includes('full');
  const closed = view.chests.filter(({ opened }) => !opened);
  const count = (way: 'up' | 'down'): number => view.stairs.filter((stairs) => stairs.way === way).length;
  return {
    id: `${ROOM_ENTRY}${id}`,
    numbers: {
      on_map: 1,
      map_left: box.x, map_top: box.y, map_wide: box.w, map_tall: box.h,
      here: flag(id === place.room), seen: flag(isSeen), owned: 1,
      chests: closed.filter(({ chest }) => chest.size === 'small').length,
      big_chests: closed.filter(({ chest }) => chest.size === 'big').length,
      locked_doors: view.doors.filter(({ door, kindKnown }) => kindKnown && isLocked(door, word)).length,
      stairs_up: count('up'), stairs_down: count('down'),
    },
    texts: { name: isSeen ? words.roomName(room) : words.notSeen, text: '' },
  };
};

export { roomEntry };
