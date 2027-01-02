/* @layer renderer-lib @kind logic */
import { wasmGetWorldMapFacts } from '@rotp/game-core';
import { useHudSettingsStore } from '@app/stores/hud-settings-store';
import { landingToward } from './landing-toward';
import { nextLanding } from './next-landing';
import type { LandingStep } from './stepped-landing.type';
import { WAYS } from './world-page.constants';

const steppedLanding = (offered: readonly number[], landing: number, { by, way }: LandingStep): number => {
  const heading = WAYS[way];
  const places = wasmGetWorldMapFacts()?.birdPlaces;
  if (useHudSettingsStore.getState().isBirdByNumber || !heading || !places) return nextLanding(offered, landing, by);
  return landingToward({ places, offered, landing, heading });
};

export { steppedLanding };
