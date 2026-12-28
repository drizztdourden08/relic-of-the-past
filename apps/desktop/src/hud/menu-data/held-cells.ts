/* @layer renderer-hud @kind logic */
import { SHARED_SLOT } from '@rotp/game-data';
import type { ItemCell } from '@rotp/game-data';
import { boomerangCells } from './boomerang-cells';
import { ITEM_IDS, MUSHROOM, MUSHROOM_RECORD, MUSHROOM_VALUE, POWDER_ITEM, POWDER_RECORD } from './menu-data.constants';
import type { HeldCell, MenuGame } from './menu-data.type';
import { BOOMERANG_ITEM } from './shared-entries.constants';
import { spriteOf } from './sprite-of';

const heldCells = (
  cells: readonly ItemCell[], { inventory, mushroomHeld }: Pick<MenuGame, 'inventory' | 'mushroomHeld'>,
): HeldCell[] => cells.flatMap((cell): HeldCell[] => {
  const id = ITEM_IDS[cell.hudItem - 1] ?? '';
  if (cell.hudItem === BOOMERANG_ITEM) return boomerangCells(cell, id, inventory);
  if (cell.hudItem !== POWDER_ITEM) return [{ ...cell, id, apart: false }];
  const saved = inventory.items[cell.saveIndex] ?? 0;
  const powder = saved > MUSHROOM_VALUE;
  const hasPowder = powder || (inventory.shared & SHARED_SLOT.powder) !== 0;
  const hasMushroom = saved === MUSHROOM_VALUE || mushroomHeld;
  const isPair = hasPowder && hasMushroom && inventory.shared !== 0;
  const pairOf = (other: string): Pick<HeldCell, 'pairOf'> => (isPair ? { pairOf: other } : {});
  return [
    { ...cell, id, sprite: spriteOf(POWDER_RECORD), owned: hasPowder, apart: !powder, ...pairOf(MUSHROOM) },
    { ...cell, id: MUSHROOM, sprite: spriteOf(MUSHROOM_RECORD), owned: hasMushroom, apart: powder, ...pairOf(id) },
  ];
});

export { heldCells };
