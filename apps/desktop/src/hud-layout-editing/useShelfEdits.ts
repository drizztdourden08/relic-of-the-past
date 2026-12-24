/* @layer renderer-components @kind hook */
import { useCallback } from 'react';
import { useHudLayoutStore } from '@app/stores/hud-layout-store';
import type { ShelfEditsInput } from './shelf-edits.type';

const useShelfEdits = (input: ShelfEditsInput) => {
  const { shelf, origin, setOrigin, open, settle } = input;
  const { rename, remove } = shelf;
  const originId = origin?.id ?? null;

  const renameLayout = useCallback(async (id: string, name: string) => {
    const saved = await rename(id, name);
    if (!saved) return;
    const live = useHudLayoutStore.getState();
    if (live.layoutId === id) live.setLayout({ ...live.layout, name: saved.name });
    if (originId !== id) return;
    if (origin) setOrigin({ ...origin, name: saved.name });
    settle((current) => ({ ...current, name: saved.name }));
  }, [origin, originId, rename, setOrigin, settle]);

  const deleteLayout = useCallback(async (id: string) => {
    const fallback = await remove(id);
    if (!fallback) return;
    const live = useHudLayoutStore.getState();
    if (live.layoutId === id) live.setLayout(fallback);
    if (originId === id) open(fallback);
  }, [open, originId, remove]);

  return { renameLayout, deleteLayout };
};

export { useShelfEdits };
