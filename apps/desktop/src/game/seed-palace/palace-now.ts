/* @layer bridge-wasm @kind logic */
import { useProfilesStore } from '@drizztdourden08/brock-react';
import { isExtraDungeonAvailable, liveSettingsNow, palaceInPlay } from '@rotp/game-core';
import type { PalaceHere } from './palace-here.type';
import { seedHoldsPalace } from './seed-holds-palace';

const palaceNow = (): PalaceHere => {
  const settings = liveSettingsNow();
  const isVanillaSafe = settings?.vanillaSafe === true;
  const isInSeed = !isVanillaSafe && seedHoldsPalace(useProfilesStore.getState().active?.randomizer);
  return {
    hasFiles: isExtraDungeonAvailable(),
    isOn: isInSeed || (settings !== null && palaceInPlay(settings)),
    isVanillaSafe,
  };
};

export { palaceNow };
