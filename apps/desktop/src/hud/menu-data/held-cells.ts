/* @layer renderer-hud @kind logic */
import { SHARED_SLOT } from '@rotp/game-data';
import type { ItemCell } from '@rotp/game-data';
import { ITEM_IDS, MUSHROOM, MUSHROOM_RECORD, MUSHROOM_VALUE, POWDER_ITEM, POWDER_RECORD } from './menu-data.constants';
import type { HeldCell, MenuGame } from './menu-data.type';
import { spriteOf } from './sprite-of';

const heldCells = (
  cells: readonly ItemCell[], { inventory: { items, shared }, mushroomHeld }: Pick<MenuGame, 'inventory' | 'mushroomHeld'>,
): HeldCell[] => cells.flatMap((cell): HeldCell[] => {
  const id = ITEM_IDS[cell.hudItem - 1] ?? '';
  if (cell.hudItem !== POWDER_ITEM) return [{ ...cell, id, apart: false }];
  const saved = items[cell.saveIndex] ?? 0;
  const powder = saved > MUSHROOM_VALUE;
  return [
    { ...cell, id, sprite: spriteOf(POWDER_RECORD), owned: powder || (shared & SHARED_SLOT.powder) !== 0, apart: !powder },
    {
      ...cell, id: MUSHROOM, sprite: spriteOf(MUSHROOM_RECORD), owned: saved === MUSHROOM_VALUE || mushroomHeld,
      apart: powder,
    },
  ];
});

export { heldCells };
