/* @layer renderer-components @kind hook */
import { useCallback, useEffect, useState } from 'react';
import type { NamePackSummary } from '@rotp/languages';
import { useInstalledPacks } from '@app/hooks/useInstalledPacks';
import { listNamesPacks } from '@app/storage/names-packs-store';

const useNamesPacks = () => {
  const [packs, setPacks] = useState<NamePackSummary[]>([]);
  const [selectedPack, setSelectedPack] = useState<string | null>(null);
  const installed = useInstalledPacks();

  const refreshPacks = useCallback(async (): Promise<void> => {
    setPacks(await listNamesPacks().catch(() => []));
  }, []);

  useEffect(() => { void refreshPacks(); }, [refreshPacks, installed]);

  return { packs, selectedPack, setSelectedPack, refreshPacks };
};

export { useNamesPacks };
