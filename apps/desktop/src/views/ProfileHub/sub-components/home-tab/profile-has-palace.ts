/* @layer renderer-components @kind logic */
import { extraDungeonOn } from '@rotp/features';
import { mergeSettings } from '@rotp/game-core';
import { readConfig } from '@app/storage/profile-store';

const profileHasPalace = async (profileId: string): Promise<boolean> =>
  extraDungeonOn(mergeSettings((await readConfig(profileId)) ?? {}));

export { profileHasPalace };
