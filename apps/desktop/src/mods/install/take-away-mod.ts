/* @layer renderer-app @kind logic */
import { keptContent, removeMod } from '@rotp/mods';
import { changeText } from '@app/storage/assets-store';
import { modRecords } from '@app/storage/mod-records';
import { platformFiles } from '@app/storage/platform-files';
import { listProfiles, updateProfile } from '@app/storage/profile-store';
import { readMods } from '../run/read-mods';
import { stopMod } from '../run/stop-mod';

const takeAwayMod = async (id: string, keepData: boolean): Promise<void> => {
  stopMod(id);
  for (const profile of await listProfiles()) {
    if (profile.mods?.includes(id) === true) await updateProfile(profile.id, { mods: profile.mods.filter((one) => one !== id) });
    if (!keepData) await modRecords.remove(profile.id, id);
  }
  const files = platformFiles();
  const remove = (): Promise<void> => removeMod(files, id);
  await ((await keptContent(files, id)).packs.some(({ kind }) => kind === 'language') ? changeText(remove) : remove());
  await readMods();
};

export { takeAwayMod };
