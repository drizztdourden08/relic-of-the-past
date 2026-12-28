/* @layer renderer-hooks @kind hook */
import { useCallback } from 'react';
import { useProfilesStore } from '@drizztdourden08/brock-react';
import { setProfileSpritePacks } from '@app/storage/sprite-packs-store';
import { useSpriteStudioStore } from '@app/stores/sprite-studio-store';
import { NO_ON_PACKS, NO_ROM } from '../sprite-pack-host.constants';

const onPacksOf = (active: Profile | null): readonly string[] => active?.spritePacks ?? NO_ON_PACKS;

const useOnPacks = () => {
  const romFile = useProfilesStore((s) => s.active?.romFile ?? NO_ROM);
  const onIds = useProfilesStore((s) => onPacksOf(s.active));

  const setOnIds = useCallback(async (next: (now: readonly string[]) => readonly string[]) => {
    const { active } = useProfilesStore.getState();
    if (active) await setProfileSpritePacks(active.id, next(onPacksOf(active)));
  }, []);

  const reorderPacks = useCallback(async (packIds: string[]) => {
    useSpriteStudioStore.getState().setOrder(packIds);
    await setOnIds((now) => [...packIds.filter((id) => now.includes(id)), ...now.filter((id) => !packIds.includes(id))]);
  }, [setOnIds]);

  return { romFile, onIds, setOnIds, reorderPacks };
};

export { useOnPacks };
