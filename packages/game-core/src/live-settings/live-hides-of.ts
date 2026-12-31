/* @layer bridge-wasm @kind logic */
import type { GameSettings } from '@rotp/features';
import type { LiveHides } from './live-settings.type';
import { liveSettingsState } from './live-settings-state';

const liveHidesOf = (settings: GameSettings): LiveHides => {
  const enhancedHud = settings.hudMode === 'enhanced' && liveSettingsState.hudPictures;
  return {
    hideSpaceBeyondWalls: !settings.vanillaSafe && Boolean(settings.hideSpaceBeyondWalls),
    hudHidden: enhancedHud && settings.hudEnhancedParts.includes('main'),
    pauseHidden: enhancedHud && settings.hudEnhancedParts.includes('pause'),
  };
};

export { liveHidesOf };
