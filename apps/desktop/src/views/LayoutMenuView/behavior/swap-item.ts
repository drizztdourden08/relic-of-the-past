/* @layer renderer-hud @kind logic */
import { setGear, wasmHostSetSharedSlot } from '@rotp/game-core';
import { hudItemOf, POUCH_VALUES, wearTarget } from '@app/hud/menu-data';
import type { MenuGame } from '@app/hud/menu-data';
import { PAIR_SUM } from './swap-item.constants';

const swapItem = (entry: string, game: MenuGame): void => {
  const held = POUCH_VALUES[entry];
  if (held !== undefined) {
    wasmHostSetSharedSlot(hudItemOf('items', entry), PAIR_SUM - held);
    return;
  }
  const next = wearTarget({ list: 'gear', entry, on: true }, game);
  if (next) setGear(next.kind, next.tier);
};

export { swapItem };
