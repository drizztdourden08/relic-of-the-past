/* @layer renderer-hud @kind logic */
import { saveHostMenu } from '@rotp/game-core';
import type { HudMenuEffect } from '@rotp/hud';
import type { MenuGame } from '@app/hud/menu-data';
import { turnMapPage } from '@app/game/map-view';
import { turnWorldPage } from '@app/game/world-map';
import { openOptions } from './open-options';
import { performEntryEffect } from './perform-entry-effect';

const performEffect = (effect: HudMenuEffect, game: MenuGame): void => {
  if ('entry' in effect) return performEntryEffect(effect, game);
  switch (effect.do) {
    case 'save': return saveHostMenu();
    case 'options': return openOptions(effect.to);
    case 'step-floor':
    case 'show-floor':
    case 'step-zoom': return turnMapPage(effect);
    case 'set-pin':
    case 'other-world': return turnWorldPage(effect);
    case 'save-quit':
    case 'close': return undefined;
  }
};

export { performEffect };
