/* @layer renderer-components @kind hook */
import { useCallback, useMemo } from 'react';
import { useProfilesStore, useT } from '@drizztdourden08/brock-react';
import { setProfilePacks } from '@app/storage/names-packs-store';
import { usePackWork } from '../../../../DataManager/sub-components/pack-work';

const usePackSwitchOff = (packId: string) => {
  const t = useT();
  const all = useProfilesStore((s) => s.profiles);
  const { busy, status, run } = usePackWork();
  const users = useMemo(() => all.filter((one) => one.namePacks?.includes(packId)), [all, packId]);

  const switchOff = useCallback((profile: Profile) => run(async () => {
    const namePacks = (profile.namePacks ?? []).filter((id) => id !== packId);
    const built = await setProfilePacks([{ profile, namePacks }]);
    return built
      ? t('data-manager:name-layers.switched-off', { name: profile.name })
      : t('data-manager:name-layers.apply-failed');
  }), [run, packId, t]);

  return { users, busy, status, switchOff };
};

export { usePackSwitchOff };
