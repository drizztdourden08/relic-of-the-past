/* @layer bridge-wasm @kind logic */
import { mergeSettings } from '@rotp/game-core';
import { listProfiles, readConfig } from '../../storage/profile-store';

const runTimerChosen = async (profileId: string): Promise<boolean> => {
  const race = (await listProfiles()).find(({ id }) => id === profileId)?.race;
  return mergeSettings((await readConfig(profileId)) ?? {}, race).runTimerEnabled;
};

export { runTimerChosen };
