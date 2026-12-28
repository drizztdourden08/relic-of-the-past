/* @layer renderer-components @kind component */
import { useCallback } from 'react';
import { useT } from '@drizztdourden08/brock-react';
import { EmptyState } from '@drizztdourden08/tessera/primitives';
import { ListDetailLayout } from '@drizztdourden08/tessera/composites';
import { CreateListPane } from '@app/compounds/CreateListPane';
import { useCreateFlow } from '@app/hooks/useCreateFlow';
import { useInstalledKind } from '@app/hooks/useInstalledKind';
import { installedOriginOf, uninstallNoticeOf, useConfirmUninstall } from '@app/views/InstalledOriginBar';
import { LanguageCreateWizard } from './LanguageCreateWizard';
import { useLanguageDelete } from './language-manager/useLanguageDelete';
import { useLanguageManagerDisplay } from './language-manager/useLanguageManagerDisplay';
import { useLanguageSets } from './language-manager/useLanguageSets';
import { useNamesPackActions } from './language-manager/useNamesPackActions';
import { useNamesPacks } from './language-manager/useNamesPacks';
import { useNewNamesPack } from './language-manager/useNewNamesPack';
import type { LanguageManagerProps } from './LanguageManager.type';
import { LanguageEditor } from '../../../language-editor';
import { LanguageSetList } from './LanguageSetList';
import { NamesPackPage } from '../../NamesPackPage';
import { NamesPackPane } from './NamesPackPane';

const LanguageManager = (props: LanguageManagerProps) => {
  const t = useT();
  const { onDeleteConfirm } = props;
  const { languages, loading, selected, setSelected, refresh, refreshThenSelect } = useLanguageSets();
  const { packs, selectedPack, setSelectedPack, refreshPacks } = useNamesPacks();
  const selectSet = useCallback((id: string | null) => { setSelectedPack(null); setSelected(id); }, [setSelectedPack, setSelected]);
  const flow = useCreateFlow({ onSelect: selectSet });
  const { pack: installed, packFor } = useInstalledKind('language', selected);
  const { confirmUninstall, uninstallError } = useConfirmUninstall(onDeleteConfirm);
  const { handleDelete, handleUninstalled } = useLanguageDelete({
    languages, selected, setSelected, refresh, packFor, confirmUninstall, onDeleteConfirm,
  });

  const { selectPack, namesPackFor, handlePackDelete, handlePackSaved, importing, revision } = useNamesPackActions({
    packs, selectedPack, setSelectedPack, setSelected, refreshPacks, confirmUninstall, onDeleteConfirm,
  });

  const { createPack, copyPack, createError } = useNewNamesPack(handlePackSaved);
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
    <NamesPackPane packs={packs} sets={languages} selected={flow.creating ? null : selectedPack} selectedSet={selected}
      isInstalled={(id) => namesPackFor(id) !== null} onSelect={selectPack} onDelete={handlePackDelete}
      onNew={createPack} newError={createError} onSaved={handlePackSaved} importing={importing} />
  );

  const editor = selected && <LanguageEditor key={selected} id={selected} readOnly={installed !== null} origin={origin} />;
  const packPage = selectedPack ? (
    <NamesPackPage key={selectedPack} packId={selectedPack} revision={revision} packs={packs} sets={languages}
      installed={namesPackFor(selectedPack) !== null} onSaved={refreshPacks} onCopy={copyPack} onSetCreated={refresh} />
  ) : null;
  const detail = flow.creating ? (
    <LanguageCreateWizard sets={languages} baseSets={ownSets} refresh={refresh} onCancel={flow.cancel} onCreated={flow.select} />
  ) : packPage ?? editor;

  return (
    <ListDetailLayout listShowTitle={false}
      listContainers={[
        { title: t('data-manager:language-manager.sets'), content: list },
        { title: t('data-manager:names-packs.title'), content: packList },
      ]}
      onBack={flow.onBack}
      collapsed={flow.listCollapsed}
      onCollapsedChange={flow.setListCollapsed}
      detail={detail}
      emptyDetail={<EmptyState message={t('data-manager:language-manager.select-set')} />}
      detailScroll={false}
      storageKey="language-studio.list"
      listLabel={t('data-manager:language-manager.language-studio')}
      detailLabel={t('data-manager:language-manager.editor')}
    />
  );
};

export { LanguageManager };
