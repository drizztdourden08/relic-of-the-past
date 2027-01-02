/* @layer renderer-lib @kind logic */
import { wasmHostBirdChoose } from '@rotp/game-core';
import type { HudWorldEffect } from '@rotp/hud';
import { useWorldMapStore } from '@app/stores/world-map-store';
import { flipLandingOrder } from './flip-landing-order';
import { otherSide } from './other-side';
import { pressPin } from './press-pin';
import { steppedLanding } from './stepped-landing';

const turnToOther = (): void => {
  const { side, here, landing, landings, chooseLanding, showSide } = useWorldMapStore.getState();
  const next = otherSide(side ?? here);
  const shown = next === here ? null : next;
  if (landing === null) return showSide(shown);
  const offered = landings[next];
  const place = offered.includes(landing) ? landing : offered[0];
  if (place !== undefined) chooseLanding(place, shown);
};

const pinAtCursor = (): void => {
  const { side, here, cursor } = useWorldMapStore.getState();
  if (cursor) pressPin({ side: side ?? here, ...cursor });
};

const turnWorldPage = (effect: HudWorldEffect): void => {
  if (effect.do === 'set-pin') return pinAtCursor();
  if (effect.do === 'other-world') return turnToOther();
  if (effect.do === 'landing-order') return flipLandingOrder();
  const { side, here, landing, landings, chooseLanding } = useWorldMapStore.getState();
  if (landing === null) return;
  const shown = side ?? here;
  if (effect.do === 'step-landing') return chooseLanding(steppedLanding(landings[shown], landing, effect), side);
  wasmHostBirdChoose(landing, shown);
};

export { turnWorldPage };
