/* @layer renderer-app @kind logic */
import { hostDrawnHud } from '@rotp/features';
import { DEFAULT_SETTINGS } from '@rotp/game-core';
import type { GameSettings } from '@rotp/features';

const itemSwitchOffered = (values: Readonly<Record<string, unknown>>): boolean => {
  const settings: GameSettings = { ...DEFAULT_SETTINGS, ...values };
  return !hostDrawnHud(settings.hudStyle);
};

export { itemSwitchOffered };
