/* @layer renderer-hud @kind logic */
import type { ItemCell } from '@rotp/game-data';
import type { HeldCell, MenuGame } from './menu-data.type';
import {
  BLUE_BOOMERANG_RECORD, BOTH_BOOMERANGS, RED_BOOMERANG, RED_BOOMERANG_RECORD, SHARED_ENTRIES,
} from './shared-entries.constants';
import { spriteOf } from './sprite-of';

const boomerangCells = (cell: ItemCell, id: string, { items, shared }: MenuGame['inventory']): HeldCell[] => {
  if ((shared & BOTH_BOOMERANGS) !== BOTH_BOOMERANGS) return [{ ...cell, id, apart: false }];
  const isRed = items[cell.saveIndex] === SHARED_ENTRIES[RED_BOOMERANG]?.value;
  return [
    { ...cell, id, sprite: spriteOf(BLUE_BOOMERANG_RECORD), apart: isRed, value: 1, pairOf: RED_BOOMERANG },
    {
      ...cell, id: RED_BOOMERANG, textId: id, sprite: spriteOf(RED_BOOMERANG_RECORD), apart: !isRed, value: 2,
      pairOf: id,
    },
  ];
};

export { boomerangCells };
