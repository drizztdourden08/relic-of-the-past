/* @layer renderer-app @kind component */
import { msg } from '@drizztdourden08/brock-core/i18n';
import type { ScreenMeta } from '@drizztdourden08/brock-react';
import { getProfileId } from '@rotp/game-core';
import { isExperimental } from '@app/shell/show-rules';
import { SaveStudio } from '@app/views/SaveStudio';
import { useDataLibrary } from '@app/views/DataManager/behavior/useDataLibrary';

const meta: ScreenMeta = {
  title: msg('views-data-home:studios.saves.title'),
  icon: 'save',
  showHeader: true,
  order: 4,
  fill: true,
  when: isExperimental,
  keywords: ['save', 'file', 'sram', 'srm', 'slot', 'backup', 'import', 'export'],
};

const SavesPage = () => {
  const { profileMgmt, isGameRunning } = useDataLibrary();
  const runningProfileId = isGameRunning ? getProfileId() ?? profileMgmt.activeProfile?.id ?? null : null;

  return <SaveStudio profiles={profileMgmt.profiles} isGameRunning={isGameRunning} runningProfileId={runningProfileId} />;
};

export default SavesPage;
export { meta };
