/* @layer renderer-hud @kind logic */
import { wasmHostSetSharedSlot } from '@rotp/game-core';
import { arrowTypeOf } from '@rotp/game-data';
import { hudItemOf, SHARED_ENTRIES } from '@app/hud/menu-data';
import type { MenuGame } from '@app/hud/menu-data';
import { BOW_ENTRY, FIRST_OF_PAIR, PAIR_SUM } from './swap-item.constants';

const swapItem = (entry: string, { inventory }: MenuGame): void => {
  const held = entry === BOW_ENTRY ? FIRST_OF_PAIR + arrowTypeOf(inventory.items[0] ?? 0) : SHARED_ENTRIES[entry]?.value;
  if (held !== undefined) wasmHostSetSharedSlot(hudItemOf('items', entry), PAIR_SUM - held);
};

export { swapItem };
