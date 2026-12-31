/* @layer renderer-app @kind logic */
import { useProfilesStore } from '@drizztdourden08/brock-react';
import type { ModPack } from '@rotp/mods';
import { hudPackLayoutId } from '@rotp/packs';
import { updateProfile } from '@app/storage/profile-store';
import type { TakeWays } from './take-pack.type';

const takePack = async ({ kind, id }: ModPack, { chooseLayout, wear }: TakeWays): Promise<void> => {
  const { active } = useProfilesStore.getState();
  if (kind === 'hud') chooseLayout(hudPackLayoutId(id));
  else if (kind === 'character') wear(id);
  else if (kind === 'language' && active !== null) await updateProfile(active.id, { language: id });
};

export { takePack };
