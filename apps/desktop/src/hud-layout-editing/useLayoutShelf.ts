/* @layer renderer-components @kind hook */
import { useCallback, useMemo, useState } from 'react';
import { deleteCustomLayout, fallbackLayout, listLayouts, saveCustomLayout } from '@app/hud/layout-document-io';
import type { HudLayout } from '@rotp/hud';
import type { LayoutShelf } from './layout-draft.type';

const useLayoutShelf = (): LayoutShelf => {
  const [layouts, setLayouts] = useState<readonly HudLayout[]>([]);

  const refresh = useCallback(async () => { setLayouts(await listLayouts()); }, []);

  const rename = useCallback(async (id: string, name: string) => {
    const found = (await listLayouts()).find((layout) => layout.id === id && !layout.builtIn);
    if (!found) return null;
    const saved = await saveCustomLayout({ ...found, name: name.trim() });
    await refresh();
    return saved;
  }, [refresh]);

  const remove = useCallback(async (id: string) => {
    const found = (await listLayouts()).find((layout) => layout.id === id && !layout.builtIn);
    if (!found) return null;
    await deleteCustomLayout(id);
    await refresh();
    return fallbackLayout(found);
  }, [refresh]);

  return useMemo(() => ({ layouts, refresh, rename, remove }), [layouts, refresh, remove, rename]);
};

export { useLayoutShelf };
