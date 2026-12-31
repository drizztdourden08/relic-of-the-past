/* @layer renderer-app @kind logic */
import { settings, useProfilesStore } from '@drizztdourden08/brock-react';
import type { ModPack } from '@rotp/mods';
import { hudPackLayoutId } from '@rotp/packs';
import { updateProfile } from '@app/storage/profile-store';

const takePack = async ({ kind, id }: ModPack, chooseLayout: (layoutId: string) => void): Promise<void> => {
  const { active } = useProfilesStore.getState();
  if (kind === 'hud') chooseLayout(hudPackLayoutId(id));
  else if (kind === 'character') settings.set('linkSprite', id);
  else if (kind === 'language' && active !== null) await updateProfile(active.id, { language: id });
};

export { takePack };
