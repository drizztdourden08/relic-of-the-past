/* @layer renderer-lib @kind logic */
import { wasmHostBirdChoose } from '@rotp/game-core';
import type { HudWorldEffect } from '@rotp/hud';
import { useWorldMapStore } from '@app/stores/world-map-store';
import { nextLanding } from './next-landing';
import { otherSide } from './other-side';
import { pressPin } from './press-pin';

const turnToOther = (): void => {
  const { side, here, showSide } = useWorldMapStore.getState();
  const next = otherSide(side ?? here);
  showSide(next === here ? null : next);
};

const pinAtCursor = (): void => {
  const { side, here, cursor } = useWorldMapStore.getState();
  if (cursor) pressPin({ side: side ?? here, ...cursor });
};

const turnWorldPage = (effect: HudWorldEffect): void => {
  if (effect.do === 'set-pin') return pinAtCursor();
  if (effect.do === 'other-world') return turnToOther();
  const { landing, side, here, chooseLanding } = useWorldMapStore.getState();
  if (landing === null) return;
  if (effect.do === 'step-landing') return chooseLanding(nextLanding(landing, effect.by));
  wasmHostBirdChoose(landing, side ?? here);
};

export { turnWorldPage };
