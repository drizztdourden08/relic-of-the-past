/* @layer renderer-other @kind hook */
import type { Text } from '@drizztdourden08/brock-core/i18n';
import { requireHostApi, useText } from '@drizztdourden08/brock-react';
import { useCallback, useState } from 'react';
import { catalogApi, useCatalogInstalled } from '@drizztdourden08/brock-catalog/renderer';
import type { InstalledPack } from '@rotp/hub-contracts';
import { NO_CATALOG } from '@app/hookshop-reads';
import { refreshProfiles } from '@app/storage/profile-store';
import { useLanguageUsers } from './useLanguageUsers';

const useInstalledActions = () => {
  const text = useText();
  const { usersOf, tellFallback } = useLanguageUsers();
  const reload = useCatalogInstalled((state) => state.reload);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<Text | null>(null);

  const begin = useCallback(() => {
    setBusy(true);
    setError(null);
  }, []);

  const finish = useCallback(async (failure: Text | null) => {
    await reload();
    setBusy(false);
    setError(failure);
  }, [reload]);

  const uninstall = useCallback(async (pack: InstalledPack): Promise<boolean> => {
    const players = pack.kind === 'language' ? usersOf(pack.installedName) : [];
    begin();
    const result = (await catalogApi()?.uninstall(pack.itemId)) ?? NO_CATALOG;
    if (result.ok) {
      await refreshProfiles();
      tellFallback(players);
    }
    await finish(result.ok ? null : result.error);
    return result.ok;
  }, [begin, finish, tellFallback, usersOf]);

  const duplicate = useCallback(async (pack: InstalledPack): Promise<string | null> => {
    begin();
    const result = await requireHostApi().storeDuplicate(pack.itemId);
    await finish(result.ok ? null : result.error);
    return result.ok ? result.data.name : null;
  }, [begin, finish]);

  const update = useCallback(async (pack: InstalledPack): Promise<string | null> => {
    begin();
    const result = (await catalogApi()?.install({ itemId: pack.itemId, version: null })) ?? { ...NO_CATALOG, cancelled: false };
    const wroteNothing = result.ok || result.cancelled;
    await finish(wroteNothing ? null : result.error);
    return result.ok ? result.record.installedName : null;
  }, [begin, finish]);

  return { busy, error: error === null ? null : text(error), uninstall, duplicate, update };
};

export { useInstalledActions };
