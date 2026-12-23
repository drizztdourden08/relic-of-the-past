/* @layer renderer-hud @kind logic */
import { saveHostMenu, setActiveItem, setGear } from '@rotp/game-core';
import { nav } from '@drizztdourden08/brock-react';
import type { HudMenuEffect } from '@rotp/hud';
import { hudItemOf, wearTarget } from '@app/hud/menu-data';
import type { MenuGame } from '@app/hud/menu-data';
import { pressItemOnce } from '@app/input/item-press';
import { useControlSchemeStore } from '@app/stores/control-scheme-store';
import { assignSlot } from './assign-slot';

const wear = (effect: Extract<HudMenuEffect, { do: 'wear' }>, game: MenuGame): void => {
  const target = wearTarget(effect, game);
  if (target) setGear(target.kind, target.tier);
};

const performEffect = (effect: HudMenuEffect, game: MenuGame): void => {
  switch (effect.do) {
    case 'assign': return assignSlot(effect, game);
    case 'unassign': return useControlSchemeStore.getState().clearAssignment(effect.slot);
    case 'wear': return wear(effect, game);
    case 'pick': return setActiveItem(hudItemOf(effect.list, effect.entry));
    case 'use': return pressItemOnce(hudItemOf(effect.list, effect.entry));
    case 'save': return saveHostMenu();
    case 'options': return void nav.open('game/picture');
    default: return undefined;
  }
};

export { performEffect };
