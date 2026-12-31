/* @layer renderer-app @kind hook */
import { useMemo, useSyncExternalStore } from 'react';
import type { ModRow } from '../mod-rows.type';
import { modRows } from '../mod-rows';

const useModRows = (): readonly ModRow[] => {
  const owned = useSyncExternalStore(modRows.subscribe, modRows.list);
  return useMemo(() => owned.map(({ item }) => item), [owned]);
};

export { useModRows };
