/* @layer renderer-components @kind component */
import { useCallback, useState } from 'react';
import { useT } from '@drizztdourden08/brock-react';
import { EmptyState } from '@drizztdourden08/tessera/primitives';
import { ListDetailLayout } from '@drizztdourden08/tessera/composites';
import { CreateListPane } from '@app/compounds/CreateListPane';
import { useCreateFlow } from '@app/hooks/useCreateFlow';
import { useInstalledKind } from '@app/hooks/useInstalledKind';
import { installedOriginOf, uninstallNoticeOf, useConfirmUninstall } from '@app/views/InstalledOriginBar';
import { LanguageCreateWizard } from './language-manager/LanguageCreateWizard';
import { NamesFromPatch } from './language-manager/NamesFromPatch';
import { useLanguageDelete } from './language-manager/useLanguageDelete';
import { useLanguageManagerDisplay } from './language-manager/useLanguageManagerDisplay';
import { useLanguageSets } from './language-manager/useLanguageSets';
import { useNamesPackActions } from './language-manager/useNamesPackActions';
import { useNamesPacks } from './language-manager/useNamesPacks';
import { useNewNamesPack } from './language-manager/useNewNamesPack';
import type { LanguageManagerProps } from './LanguageManager.type';
import { LanguageEditor } from '../../../language-editor';
import { LanguageSetList } from './LanguageSetList';
import { NameLayers } from './NameLayers';
import { NamesPackList } from './NamesPackList';
import { PackageNamesDialog } from './PackageNamesDialog';

const LanguageManager = (props: LanguageManagerProps) => {
  const t = useT();
  const { onDeleteConfirm } = props;
  const { languages, loading, selected, setSelected, refresh, refreshThenSelect } = useLanguageSets();
  const { packs, selectedPack, setSelectedPack, refreshPacks } = useNamesPacks();
  const [packaging, setPackaging] = useState(false);
  const [fromPatch, setFromPatch] = useState(false);
  const selectSet = useCallback((id: string | null) => { setSelectedPack(null); setSelected(id); }, [setSelectedPack, setSelected]);
  const flow = useCreateFlow({ onSelect: selectSet });
  const { pack: installed, packFor } = useInstalledKind('language', selected);
  const { confirmUninstall, uninstallError } = useConfirmUninstall(onDeleteConfirm);
  const { handleDelete, handleUninstalled } = useLanguageDelete({
    selected, setSelected, refresh, packFor, confirmUninstall, onDeleteConfirm,
  });

  const { selectPack, namesPackFor, handlePackDelete, handlePackSaved, importPack, importError } = useNamesPackActions({
    packs, selectedPack, setSelectedPack, setSelected, refreshPacks, confirmUninstall, onDeleteConfirm,
  });

  const { createPack, createError } = useNewNamesPack(handlePackSaved);
  const { setLabel, isInstalled, ownSets } = useLanguageManagerDisplay({ languages, packFor });

  const origin = installedOriginOf(installed, refreshThenSelect, handleUninstalled);
  const notice = uninstallNoticeOf(uninstallError);

  const list = (
    <CreateListPane label={t('data-manager:language-manager.new-language')} creating={flow.creating} onCreate={flow.start} notice={notice}>
      <LanguageSetList sets={languages} loading={loading} selected={flow.creating ? null : selected} labelOf={setLabel}
        isInstalled={isInstalled} onSelect={flow.select} onDelete={handleDelete} />
    </CreateListPane>
  );

  const packList = (
    <NamesPackList packs={packs} selected={flow.creating ? null : selectedPack} canPackage={languages.length > 0}
      isInstalled={(id) => namesPackFor(id) !== null} onSelect={selectPack} onDelete={handlePackDelete} onNew={createPack} onPackage={() => setPackaging(true)}
      onFromPatch={() => setFromPatch(true)} onImport={() => { void importPack(); }} importError={createError ?? importError} />
  );

  const editor = selected && <LanguageEditor key={selected} id={selected} readOnly={installed !== null} origin={origin} />;
  const layers = selectedPack ? <NameLayers key={selectedPack} packId={selectedPack} packs={packs} onSetCreated={refresh} /> : null;
  const detail = flow.creating ? (
    <LanguageCreateWizard sets={languages} baseSets={ownSets} refresh={refresh} onCancel={flow.cancel} onCreated={flow.select} />
  ) : layers ?? editor;

  return (
    <>
      <ListDetailLayout listShowTitle={false}
        listContainers={[
          { title: t('data-manager:language-manager.sets'), content: list },
          { title: t('data-manager:names-packs.title'), content: packList },
        ]}
        collapsed={flow.listCollapsed}
        onCollapsedChange={flow.setListCollapsed}
        detail={detail}
        emptyDetail={<EmptyState message={t('data-manager:language-manager.select-set')} />}
        detailScroll={Boolean(layers) && !flow.creating}
        storageKey="language-studio.list"
        listLabel={t('data-manager:language-manager.language-studio')}
        detailLabel={t('data-manager:language-manager.editor')}
      />
      <PackageNamesDialog open={packaging} sets={languages} initialSetId={selected} onClose={() => setPackaging(false)} onSaved={handlePackSaved} />
      <NamesFromPatch open={fromPatch} sets={languages} onClose={() => setFromPatch(false)} onSaved={handlePackSaved} />
    </>
  );
};

export { LanguageManager };
