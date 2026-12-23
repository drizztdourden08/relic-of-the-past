/* @layer renderer-components @kind hook */
import { useCallback, useState } from 'react';
import { useInstalledKind } from '@app/hooks/useInstalledKind';
import type { NamesPackActionsParams } from './names-pack-actions.type';
import { useNamesPackDelete } from './useNamesPackDelete';
import { useNamesPackImport } from './useNamesPackImport';

const useNamesPackActions = (params: NamesPackActionsParams) => {
  const { packs, selectedPack, setSelectedPack, setSelected, refreshPacks, confirmUninstall, onDeleteConfirm } = params;
  const [revision, setRevision] = useState(0);
  const selectPack = useCallback((id: string | null) => { if (id) setSelected(null); setSelectedPack(id); }, [setSelectedPack, setSelected]);
  const { packFor } = useInstalledKind('names', selectedPack);
  const { handleDelete } = useNamesPackDelete({
    packs, selected: selectedPack, setSelected: selectPack, refresh: refreshPacks, packFor, confirmUninstall, onDeleteConfirm,
  });
  const handlePackSaved = useCallback((id: string) => {
    void refreshPacks().then(() => {
      selectPack(id);
      setRevision((current) => current + 1);
    });
  }, [refreshPacks, selectPack]);
  const importing = useNamesPackImport(handlePackSaved);

  return { selectPack, namesPackFor: packFor, handlePackDelete: handleDelete, handlePackSaved, importing, revision };
};

export { useNamesPackActions };
