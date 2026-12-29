/* @layer bridge-wasm @kind logic */
import type { GameSettings } from '@rotp/features';
import { hostDrawnHud } from '@rotp/features';
import { enhancedAspectAllowed } from './enhanced-aspect-allowed';

const hudStyleForPicture = (settings: GameSettings): Pick<GameSettings, 'hudStyle' | 'hudStyleWaits'> | null => {
  const isWide = enhancedAspectAllowed(settings);
  if (!isWide && hostDrawnHud(settings.hudStyle)) return { hudStyle: 'vanilla', hudStyleWaits: true };
  return isWide && settings.hudStyleWaits ? { hudStyle: 'modern', hudStyleWaits: false } : null;
};

export { hudStyleForPicture };
