/* @layer renderer-hud @kind logic */
import { saveHostMenu } from '@rotp/game-core';
import type { HudMenuEffect } from '@rotp/hud';
import { swapPicture } from '@app/game/picture-swap';
import type { MenuGame } from '@app/hud/menu-data';
import { isMapEffect } from './is-map-effect';
import { openOptions } from './open-options';
import { performEntryEffect } from './perform-entry-effect';
import { performMapEffect } from './perform-map-effect';

const performEffect = (effect: HudMenuEffect, game: MenuGame): void => {
  if ('entry' in effect) return performEntryEffect(effect, game);
  if (isMapEffect(effect)) return performMapEffect(effect);
  switch (effect.do) {
    case 'save': return saveHostMenu();
    case 'swap-picture': return swapPicture();
    case 'options': return openOptions(effect.to);
    case 'save-quit':
    case 'close': return undefined;
  }
};

export { performEffect };
