/* @layer renderer-app @kind component */
import { useCallback } from 'react';
import { msg } from '@drizztdourden08/brock-core/i18n';
import type { PageProps, ScreenMeta } from '@drizztdourden08/brock-react';
import { readyRomsOf } from '@app/views/DataManager/behavior/ready-roms-of';
import { useDataLibrary } from '@app/views/DataManager/behavior/useDataLibrary';
import { PROFILES_ROUTE } from '@app/views/DataManager/library-routes.constants';
import { RomManager } from '@app/views/DataManager/sub-components/RomManager';

const meta: ScreenMeta = { title: msg('views-data-home:library.roms.title'), icon: 'gamepad-2', showHeader: true, order: 2, fill: true, keywords: ['rom', 'import', 'extract', 'assets', 'sfc', 'cartridge'] };

const RomsPage = (props: PageProps) => {
  const { open } = props;
  const { profileMgmt, loaded, refresh } = useDataLibrary();
  const { profiles, romDisplayInfos, handleImportRom, handleExtractAssets, handleDeleteRom } = profileMgmt;
  const needsProfile = loaded && profiles.length === 0 && readyRomsOf(romDisplayInfos).length > 0;

  const createFirstProfile = useCallback(() => open(PROFILES_ROUTE, { create: true }), [open]);

  return (
    <RomManager
      romStatuses={romDisplayInfos}
      onImportRom={handleImportRom}
      onExtractAssets={handleExtractAssets}
      onDeleteRom={handleDeleteRom}
      onRefresh={refresh}
      onCreateFirstProfile={needsProfile ? createFirstProfile : null}
    />
  );
};

export default RomsPage;
export { meta };
