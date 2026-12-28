/* @layer renderer-app @kind logic */
import { experimentalFeaturesEnabled } from '@rotp/features';
import { DEFAULT_SETTINGS, enhancedAspectAllowed } from '@rotp/game-core';
import type { GameSettings } from '@rotp/game-core';

const hudLayoutOffered = (values: Readonly<Record<string, unknown>>): boolean => {
  const settings: GameSettings = { ...DEFAULT_SETTINGS, ...values };
  return experimentalFeaturesEnabled(settings) && enhancedAspectAllowed(settings);
};

export { hudLayoutOffered };
