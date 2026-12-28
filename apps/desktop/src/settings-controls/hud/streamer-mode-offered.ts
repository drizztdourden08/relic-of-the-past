/* @layer renderer-app @kind logic */
import { experimentalFeaturesEnabled } from '@rotp/features';
import { DEFAULT_SETTINGS } from '@rotp/game-core';
import type { GameSettings } from '@rotp/game-core';

const streamerModeOffered = (values: Readonly<Record<string, unknown>>): boolean => {
  const settings: GameSettings = { ...DEFAULT_SETTINGS, ...values };
  return settings.hudStyle === 'modern' && !settings.vanillaSafe && experimentalFeaturesEnabled(settings);
};

export { streamerModeOffered };
