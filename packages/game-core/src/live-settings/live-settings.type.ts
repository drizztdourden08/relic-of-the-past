/* @layer bridge-wasm @kind types */
import type { GameSettings } from '@rotp/features';

type LiveSettingsState = {
  settings: GameSettings | null;
  hudPictures: boolean;
};

type LiveHides = {
  hideSpaceBeyondWalls: boolean;
  hudHidden: boolean;
  pauseHidden: boolean;
};

export type { LiveHides, LiveSettingsState };
