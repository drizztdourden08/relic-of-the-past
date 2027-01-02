/* @layer renderer-hud @kind logic */
import type { HudMapEffect, HudWorldEffect } from '@rotp/hud';
import { turnMapPage } from '@app/game/map-view';
import { turnWorldPage } from '@app/game/world-map';

const performMapEffect = (effect: HudMapEffect | HudWorldEffect): void => {
  switch (effect.do) {
    case 'step-floor':
    case 'show-floor':
    case 'step-zoom': return turnMapPage(effect);
    case 'set-pin':
    case 'other-world':
    case 'step-landing':
    case 'landing-order':
    case 'fly': return turnWorldPage(effect);
  }
};

export { performMapEffect };
