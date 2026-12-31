/* @layer renderer-app @kind hook */
import { useMemo } from 'react';
import { useProfilesStore, useSettings } from '@drizztdourden08/brock-react';
import type { AppSettings } from '@app/settings.type';
import { useModsStore } from '@app/stores/mods-store';
import { joinedPacks } from './joined-packs';
import { modContentsNow } from './mod-contents-now';
import { modPackIds } from './mod-pack-ids';

const useModSpritePacks = (): string => {
  const { settings } = useSettings<AppSettings>();
  const profile = useProfilesStore((state) => state.active);
  const state = useModsStore();
  return useMemo(() => {
    if (profile === null) return '';
    const contents = state.read ? modContentsNow(profile, settings) : [];
    return joinedPacks(modPackIds(contents, 'sprites'), profile.spritePacks).join('\n');
  }, [profile, settings, state]);
};

export { useModSpritePacks };
