/* @layer renderer-hud @kind logic */
import { setActiveItem, setGear } from '@rotp/game-core';
import { hudItemOf, wearTarget } from '@app/hud/menu-data';
import type { MenuGame } from '@app/hud/menu-data';
import { pressItemOnce } from '@app/input/item-press';
import { assignSlot } from './assign-slot';
import type { EntryEffect } from './perform-entry-effect.type';
import { takeOffSlot } from './take-off-slot';

const wear = (effect: Extract<EntryEffect, { do: 'wear' }>, game: MenuGame): void => {
  const target = wearTarget(effect, game);
  if (target) setGear(target.kind, target.tier);
};

const performEntryEffect = (effect: EntryEffect, game: MenuGame): void => {
  switch (effect.do) {
    case 'assign': return assignSlot(effect, game);
    case 'unassign': return takeOffSlot(effect.slot);
    case 'wear': return wear(effect, game);
    case 'pick': return setActiveItem(hudItemOf(effect.list, effect.entry));
    case 'use': return pressItemOnce(hudItemOf(effect.list, effect.entry));
    case 'refused': return undefined;
  }
};

export { performEntryEffect };
