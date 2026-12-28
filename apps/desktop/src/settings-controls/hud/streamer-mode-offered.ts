/* @layer renderer-app @kind logic */
import { DEFAULT_SETTINGS } from '@rotp/game-core';
import type { GameSettings } from '@rotp/features';

const streamerModeOffered = (values: Readonly<Record<string, unknown>>): boolean => {
  const settings: GameSettings = { ...DEFAULT_SETTINGS, ...values };
  return !settings.vanillaSafe;
};

export { streamerModeOffered };
