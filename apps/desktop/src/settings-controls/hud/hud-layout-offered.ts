/* @layer renderer-app @kind logic */
import { hudStylesOpen } from '@rotp/features';
import { DEFAULT_SETTINGS, enhancedAspectAllowed } from '@rotp/game-core';
import type { GameSettings } from '@rotp/features';

const hudLayoutOffered = (values: Readonly<Record<string, unknown>>): boolean => {
  const settings: GameSettings = { ...DEFAULT_SETTINGS, ...values };
  return hudStylesOpen(settings) && (settings.hudStyleWaits || enhancedAspectAllowed(settings));
};

export { hudLayoutOffered };
