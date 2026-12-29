/* @layer renderer-components @kind component */
import { useT } from '@drizztdourden08/brock-react';
import { ListDetailLayout } from '@drizztdourden08/tessera/composites';
import { useProfileManager } from './profile-manager/useProfileManager';
import { ProfileListPane } from './profile-manager/ProfileListPane';
import { ProfileEmptyDetail } from './profile-manager/ProfileEmptyDetail';
import { ProfileCreateWizard } from '@app/views/ProfileCreateWizard';
import { ProfileDetailPanel } from './profile-manager/profile-detail/ProfileDetailPanel';
import type { ProfileManagerProps } from './ProfileManager.type';

const ProfileManager = (props: ProfileManagerProps) => {
  const t = useT();
  const { profiles, romStatuses, romGap, createFirst, onOpenRoms, onSelectProfile, onCreateProfile, onDeleteProfile, onRefresh, loadingProfile } = props;

  const manager = useProfileManager({ profiles, romStatuses, createFirst, onRefresh });
  const { creating, languages, msuPacks, readyRoms, settings, selectedProfile, listCollapsed, copiedRace } = manager;

  const list = (
    <ProfileListPane
      manager={manager}
      profiles={profiles}
      loadingProfile={loadingProfile}
      onOpen={onSelectProfile}
      onDelete={onDeleteProfile}
    />
  );

  const detail = creating ? (
    <ProfileCreateWizard
      key={copiedRace === null ? 'new' : 'copy'}
      readyRoms={readyRoms}
      languages={languages}
      msuPacks={msuPacks}
      onCreateProfile={onCreateProfile}
      onCancel={manager.stopCreating}
      onCreated={manager.finishCreating}
      copiedRace={copiedRace}
    />
  ) : selectedProfile && (
    <ProfileDetailPanel
      key={selectedProfile.id}
      profile={selectedProfile}
      settings={settings}
      languages={languages}
      msuPacks={msuPacks}
      onSelectProfile={onSelectProfile}
      onDeleteProfile={onDeleteProfile}
      onRefresh={onRefresh}
    />
  );

  return (
    <ListDetailLayout
      listShowTitle={false}
      listContainers={[{ title: t('views-data-home:library.profiles.title'), content: list }]}
      listLabel={t('data-manager:profile-manager.profile-manager')}
      onBack={manager.onBack}
      collapsed={listCollapsed}
      onCollapsedChange={manager.setListCollapsed}
      detailScroll={!creating}
      detail={detail}
      emptyDetail={<ProfileEmptyDetail romGap={romGap} onOpenRoms={onOpenRoms} />}
    />
  );
};

export { ProfileManager };
