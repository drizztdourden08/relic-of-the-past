/* @layer renderer-app @kind component */
import { useCallback } from 'react';
import { msg } from '@drizztdourden08/brock-core/i18n';
import type { PageProps, ScreenMeta } from '@drizztdourden08/brock-react';
import type { CreateProfileOptions } from '@app/profiles/types';
import { romGapOf } from '@app/views/DataManager/behavior/rom-gap-of';
import { useDataLibrary } from '@app/views/DataManager/behavior/useDataLibrary';
import { ROMS_ROUTE } from '@app/views/DataManager/library-routes.constants';
import { ProfileManager } from '@app/views/DataManager/sub-components/ProfileManager';

const meta: ScreenMeta = { title: msg('views-data-home:library.profiles.title'), icon: 'users', showHeader: true, order: 1, fill: true, keywords: ['profile', 'create', 'delete', 'preset', 'language', 'msu', 'randomizer', 'archipelago'] };

const ProfilesPage = (props: PageProps) => {
  const { open, params } = props;
  const { profileMgmt, loaded, refresh } = useDataLibrary();
  const { profiles, romDisplayInfos, loadingProfile, handleSelectProfile, handleCreateProfile, handleDeleteProfile } = profileMgmt;

  const openRoms = useCallback(() => open(ROMS_ROUTE), [open]);

  const selectProfile = useCallback((profile: Profile) => {
    void handleSelectProfile(profile).then(() => open('game'));
  }, [handleSelectProfile, open]);

  const createProfile = useCallback(async (opts: CreateProfileOptions) => {
    const result = await handleCreateProfile(opts);
    if (result.success && opts.randomizer?.mode !== 'archipelia') open('game');
    return result;
  }, [handleCreateProfile, open]);

  return (
    <ProfileManager
      profiles={profiles}
      romStatuses={romDisplayInfos}
      romGap={loaded ? romGapOf(romDisplayInfos) : null}
      createFirst={loaded && params.create === true && profiles.length === 0}
      onOpenRoms={openRoms}
      onSelectProfile={selectProfile}
      onCreateProfile={createProfile}
      onDeleteProfile={handleDeleteProfile}
      onRefresh={refresh}
      loadingProfile={loadingProfile}
    />
  );
};

export default ProfilesPage;
export { meta };
