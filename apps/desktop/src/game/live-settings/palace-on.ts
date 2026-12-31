/* @layer bridge-wasm @kind logic */
import { liveSettingsNow, palaceInPlay } from '@rotp/game-core';

const palaceOn = (): boolean => {
  const settings = liveSettingsNow();
  return settings !== null && palaceInPlay(settings);
};

export { palaceOn };
