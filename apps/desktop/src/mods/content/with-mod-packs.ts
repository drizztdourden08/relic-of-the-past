/* @layer renderer-app @kind logic */
import type { Profile } from '@app/profiles/types';
import { updateProfile } from '@app/storage/profile-store';
import { useModsStore } from '@app/stores/mods-store';
import type { ModsSettings } from '../run/mods-off-reason.type';
import { readMods } from '../run/read-mods';
import { checkStart } from '../start/check-start';
import { startWatch } from '../start/start-watch';
import { joinedPacks } from './joined-packs';
import { modContentsNow } from './mod-contents-now';
import { modPackIds } from './mod-pack-ids';
import { setPacksOn } from './set-packs-on';
import { showsPack } from './shows-pack';

const withModPacks = async (profile: Profile, settings: ModsSettings): Promise<Profile> => {
  if (profile.mods !== undefined && !useModsStore.getState().read) await readMods();
  await checkStart(profile);
  const contents = modContentsNow(profile, settings);
  setPacksOn(contents);
  if (contents.length > 0) await startWatch.begin(profile.mods ?? []);
  const names = modPackIds(contents, 'names');
  if (names.join() !== (profile.modNamePacks ?? []).join()) await updateProfile(profile.id, { modNamePacks: names });
  return {
    ...profile,
    language: profile.language !== undefined && showsPack(profile.language) ? profile.language : undefined,
    msuPack: modPackIds(contents, 'music')[0] ?? profile.msuPack,
    namePacks: joinedPacks(names, profile.namePacks),
    spritePacks: joinedPacks(modPackIds(contents, 'sprites'), profile.spritePacks),
  };
};

export { withModPacks };
