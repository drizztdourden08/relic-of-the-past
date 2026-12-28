/* @layer renderer-components @kind logic */
import type { InputProfileStore } from '@drizztdourden08/brock-input/renderer';
import { getInputManager } from '@app/input/input-manager/get-input-manager';
import { defaultInputProfile } from '@app/input/touch-pad/default-input-profile';
import { readInputProfiles, writeInputProfiles } from '@app/storage/profile-data-store';
import type { CreateProfileStoreArgs } from './controls-settings.type';
import { toBrockProfile } from './to-brock-profile';
import { toRotpProfile } from './to-rotp-profile';

const createProfileStore = ({ profileId, latest, keyboardName, touchName }: CreateProfileStoreArgs): InputProfileStore => {
  const rememberActive = (id: string) => {
    const { settings, onChange } = latest.current;
    if (settings.activeInputProfileId !== id) onChange({ activeInputProfileId: id });
  };

  return {
    load: async () => {
      let loaded = await readInputProfiles(profileId);
      if (loaded.length === 0) {
        loaded = [defaultInputProfile(touchName)];
        await writeInputProfiles(profileId, loaded);
      }
      getInputManager().setProfiles(loaded);
      return loaded.map((profile) => toBrockProfile(profile, keyboardName));
    },
    save: async (profiles) => {
      const converted = profiles.map((profile) => toRotpProfile(profile, keyboardName));
      getInputManager().setProfiles(converted);
      await writeInputProfiles(profileId, converted);
    },
    get activeId() {
      return latest.current.settings.activeInputProfileId;
    },
    activate: (profile) => {
      getInputManager().setProfile(toRotpProfile(profile, keyboardName));
      rememberActive(profile.id);
    },
    onActiveChange: (listener) => getInputManager().onActiveProfileChange((profile) => {
      listener(toBrockProfile(profile, keyboardName));
      rememberActive(profile.id);
    }),
  };
};

export { createProfileStore };
