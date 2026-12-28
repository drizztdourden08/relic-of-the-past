/* @layer renderer-hud @kind logic */
import { setActiveItem, setGear, wasmHostSetSharedSlot } from '@rotp/game-core';
import { hudItemOf, POUCH_VALUES, wearTarget } from '@app/hud/menu-data';
import type { MenuGame } from '@app/hud/menu-data';
import { pressItemOnce } from '@app/input/item-press';
import { assignSlot } from './assign-slot';
import type { EntryEffect } from './perform-entry-effect.type';
import { swapItem } from './swap-item';
import { SWAP_LISTS } from './swap-item.constants';
import { takeOffSlot } from './take-off-slot';

const wear = (effect: Extract<EntryEffect, { do: 'wear' }>, game: MenuGame): void => {
  if (SWAP_LISTS.has(effect.list)) {
    swapItem(effect.entry, game);
    return;
  }
  const target = wearTarget(effect, game);
  if (target) setGear(target.kind, target.tier);
};

const takeOut = (entry: string): void => {
  const value = POUCH_VALUES[entry];
  if (value !== undefined) wasmHostSetSharedSlot(hudItemOf('items', entry), value);
};

const pick = ({ list, entry }: { list: string; entry: string }): void => {
  takeOut(entry);
  setActiveItem(hudItemOf(list, entry));
};

const pressOnce = ({ list, entry }: { list: string; entry: string }): void => {
  takeOut(entry);
  pressItemOnce(hudItemOf(list, entry));
};

const assign = (effect: Extract<EntryEffect, { do: 'assign' }>, game: MenuGame): void => {
  takeOut(effect.entry);
  assignSlot(effect, game);
};

const performEntryEffect = (effect: EntryEffect, game: MenuGame): void => {
  switch (effect.do) {
    case 'assign': return assign(effect, game);
    case 'unassign': return takeOffSlot(effect.slot);
    case 'wear': return wear(effect, game);
    case 'pick': return pick(effect);
    case 'use': return pressOnce(effect);
    case 'refused': return undefined;
  }
};

export { performEntryEffect };
