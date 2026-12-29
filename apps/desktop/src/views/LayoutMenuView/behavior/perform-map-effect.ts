/* @layer renderer-hud @kind logic */
import type { HudMapEffect, HudWorldEffect } from '@rotp/hud';
import { turnMapPage } from '@app/game/map-view';
import { turnWorldPage } from '@app/game/world-map';

const performMapEffect = (effect: HudMapEffect | HudWorldEffect): void => {
  if (effect.do === 'step-floor' || effect.do === 'show-floor' || effect.do === 'step-zoom') return turnMapPage(effect);
  return turnWorldPage(effect);
};

export { performMapEffect };
