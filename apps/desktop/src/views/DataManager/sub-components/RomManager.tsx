/* @layer renderer-components @kind component */
import { useT } from '@drizztdourden08/brock-react';
import { RomList } from './rom-manager/RomList';
import { RomDetailPanel } from './rom-manager/RomDetailPanel';
import { RomCreateWizard } from './RomCreateWizard';
import { useRomManager } from './rom-manager/useRomManager';
import { useRomExtraction } from './rom-manager/useRomExtraction';
import { FirstProfileCallout } from './rom-manager/FirstProfileCallout';
import { EmptyState, Stack } from '@drizztdourden08/tessera/primitives';
import { ListDetailLayout } from '@drizztdourden08/tessera/composites';
import { CreateListPane } from '@app/compounds/CreateListPane';
import { useCreateFlow } from '@app/hooks/useCreateFlow';
import type { RomManagerProps } from './RomManager.type';

const RomManager = (props: RomManagerProps) => {
  const t = useT();
  const { romStatuses, onExtractAssets, onDeleteRom, onRefresh, onCreateFirstProfile } = props;
  const extraction = useRomExtraction({ onExtractAssets });
  const { extract } = extraction;
  const {
    setActiveKind,
    supplements,
    selected, setSelected,
    detail, loadingDetail,
    handleUrlImport, handleFileImport,
  } = useRomManager({ romStatuses, onRefresh, onExtractAssets: extract });
  const flow = useCreateFlow({ onSelect: setSelected });

  const selectedDetails = {
    selectedBase: romStatuses.find((rom) => rom.romFile === selected),
    selectedSupplement: supplements.find((s) => s.romFile === selected),
  };

  const list = (
    <CreateListPane label={t('data-manager:rom-manager.new-rom')} creating={flow.creating} onCreate={flow.start}>
      <RomList
        romStatuses={romStatuses}
        supplements={supplements}
        selected={flow.creating ? null : selected}
        onSelect={flow.select}
        onDelete={onDeleteRom}
      />
    </CreateListPane>
  );

  const firstProfile = onCreateFirstProfile && <FirstProfileCallout onCreate={onCreateFirstProfile} />;
  const detailPane = flow.creating ? (
    <RomCreateWizard
      extraction={extraction}
      onKindChange={setActiveKind}
      onUrlImport={handleUrlImport}
      onFileImport={handleFileImport}
      onCancel={flow.cancel}
      onCreated={flow.select}
    />
  ) : selected && (
    <Stack gap="md">
      {firstProfile}<RomDetailPanel selected={selected} loadingDetail={loadingDetail} detail={detail} {...selectedDetails} onExtractAssets={extract} />
    </Stack>
  );

  return (
    <ListDetailLayout
      listShowTitle={false}
      listContainers={[{ title: t('data-manager:rom-manager.roms-title'), content: list }]}
      onBack={flow.onBack}
      collapsed={flow.listCollapsed}
      onCollapsedChange={flow.setListCollapsed}
      listLabel={t('data-manager:rom-manager.rom-manager')}
      detail={detailPane}
      emptyDetail={<>{firstProfile}<EmptyState message={t('data-manager:rom-manager.select-a-rom-to-view')} /></>}
    />
  );
};

export { RomManager };
