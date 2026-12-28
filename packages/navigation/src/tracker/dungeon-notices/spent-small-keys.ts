/* @layer bridge-wasm @kind logic */
import { ROOM_FLAGS_BASE } from '@rotp/game-core';
import type { DungeonId } from '@rotp/game-data';
import { FIRST_DOOR_BIT } from './dungeon-notices.constants';
import { SMALL_KEY_DOORS } from './small-key-doors.constants';
import { wordAt } from './word-at';
import type { DungeonSave, SmallKeyDoor, SmallKeyDoorSide } from './dungeon-notices.type';

const ROOM_WORD_BYTES = 2;

const isSideOpen = ({ byteAt, live }: DungeonSave, { room, door }: SmallKeyDoorSide): boolean => {
  const saved = wordAt(byteAt, ROOM_FLAGS_BASE + room * ROOM_WORD_BYTES);
  const opened = live?.roomId === room ? saved | live.doorBits : saved;
  return (opened & (FIRST_DOOR_BIT >> door)) !== 0;
};

const spentSmallKeys = (dungeonId: DungeonId, save: DungeonSave, holdsBigKey: boolean): number => {
  const tookSmallKey = ({ sides, bigKeySide }: SmallKeyDoor): boolean =>
    sides.some((side) => isSideOpen(save, side))
    && (bigKeySide === undefined || !holdsBigKey || !isSideOpen(save, bigKeySide));
  return (SMALL_KEY_DOORS[dungeonId] ?? []).filter(tookSmallKey).length;
};

export { spentSmallKeys };
