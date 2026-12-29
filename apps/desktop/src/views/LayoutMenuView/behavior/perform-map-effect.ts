/* @layer renderer-hud @kind logic */
import type { HudMapEffect, HudWorldEffect } from '@rotp/hud';
import { turnMapPage } from '@app/game/map-view';
import { turnWorldPage } from '@app/game/world-map';

const performMapEffect = (effect: HudMapEffect | HudWorldEffect): void => {
  if (effect.do === 'set-pin' || effect.do === 'other-world') return turnWorldPage(effect);
  return turnMapPage(effect);
};

export { performMapEffect };
