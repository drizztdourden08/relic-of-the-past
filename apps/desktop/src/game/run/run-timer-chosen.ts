/* @layer bridge-wasm @kind logic */
import { mergeSettings } from '@rotp/game-core';
import { readConfig } from '../../storage/profile-store';

const runTimerChosen = async (profileId: string): Promise<boolean> =>
  mergeSettings((await readConfig(profileId)) ?? {}).runTimerEnabled;

export { runTimerChosen };
