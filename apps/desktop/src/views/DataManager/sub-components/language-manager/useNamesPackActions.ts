/* @layer renderer-components @kind hook */
import { useCallback } from 'react';
import { useInstalledKind } from '@app/hooks/useInstalledKind';
import type { NamesPackActionsParams } from './names-pack-actions.type';
import { useNamesPackDelete } from './useNamesPackDelete';
import { useNamesPackImport } from './useNamesPackImport';

const useNamesPackActions = (params: NamesPackActionsParams) => {
  const { packs, selectedPack, setSelectedPack, setSelected, refreshPacks, confirmUninstall, onDeleteConfirm } = params;
  const selectPack = useCallback((id: string | null) => { if (id) setSelected(null); setSelectedPack(id); }, [setSelectedPack, setSelected]);
  const { packFor } = useInstalledKind('names', selectedPack);
  const { handleDelete } = useNamesPackDelete({
    packs, selected: selectedPack, setSelected: selectPack, refresh: refreshPacks, packFor, confirmUninstall, onDeleteConfirm,
  });
  const handlePackSaved = useCallback((id: string) => { void refreshPacks().then(() => selectPack(id)); }, [refreshPacks, selectPack]);
  const { importPack, importError } = useNamesPackImport(handlePackSaved);

  return { selectPack, namesPackFor: packFor, handlePackDelete: handleDelete, handlePackSaved, importPack, importError };
};

export { useNamesPackActions };
