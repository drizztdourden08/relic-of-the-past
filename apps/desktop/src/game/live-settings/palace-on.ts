/* @layer bridge-wasm @kind logic */
import { extraDungeonOn } from '@rotp/features';
import { liveSettingsNow } from '@rotp/game-core';

const palaceOn = (): boolean => {
  const settings = liveSettingsNow();
  return settings !== null && extraDungeonOn(settings);
};

export { palaceOn };
