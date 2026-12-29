/* @layer renderer-lib @kind logic */
import type { FloorPlan } from './map-page.type';

const FIRST_CHEST_BIT = 0x10;

const chestCount = ({ map, facts: { save } }: FloorPlan): { open: number; all: number } => {
  const chests = Object.entries(map.rooms).flatMap(([id, { chests: own = [] }]) => own.map(({ index }) => ({ id: Number(id), index })));
  return { all: chests.length, open: chests.filter(({ id, index }) => (save.roomWord(id) & (FIRST_CHEST_BIT << index)) !== 0).length };
};

export { chestCount };
