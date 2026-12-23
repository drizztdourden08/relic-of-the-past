/* @layer renderer-components @kind hook */
import { useCallback, useEffect, useMemo, useState } from 'react';
import { useHudLayoutStore } from '@app/stores/hud-layout-store';
import { forkLayout, resolveStoredLayout, saveCustomLayout } from '@app/hud/layout-document-io';
import { useDraftHistory } from './useDraftHistory';
import { useLayoutShelf } from './useLayoutShelf';
import { useShelfEdits } from './useShelfEdits';
import type { HudLayout } from '@rotp/hud';
import type { LayoutDraft } from './layout-draft.type';

const sameLayout = (a: HudLayout | null, b: HudLayout | null): boolean =>
  JSON.stringify(a) === JSON.stringify(b);

const useLayoutDraft = (layoutId: string, onCommitted?: (layout: HudLayout) => void): LayoutDraft => {
  const setLiveLayout = useHudLayoutStore((s) => s.setLayout);
  const history = useDraftHistory();
  const shelf = useLayoutShelf();
  const [origin, setOrigin] = useState<HudLayout | null>(null);
  const [busy, setBusy] = useState(true);
  const { doc: draft, open: openDoc, settle, change } = history;
  const { refresh } = shelf;

  const open = useCallback((layout: HudLayout) => {
    setOrigin(layout);
    openDoc(structuredClone(layout));
  }, [openDoc]);

  useEffect(() => {
    const abort = new AbortController();
    setBusy(true);
    void (async () => {
      const opened = await resolveStoredLayout(layoutId);
      await refresh();
      if (abort.signal.aborted) return;
      open(opened);
      setBusy(false);
    })();
    return () => { abort.abort(); };
  }, [layoutId, open, refresh]);

  const setGlyphPack = useCallback((glyphPack: string) => {
    change((current) => ({ ...current, glyphPack }));
  }, [change]);

  const commit = useCallback(async (layout: HudLayout): Promise<HudLayout | null> => {
    setBusy(true);
    try {
      const saved = await saveCustomLayout(layout);
      setOrigin(saved);
      settle(() => structuredClone(saved));
      await refresh();
      setLiveLayout(saved);
      onCommitted?.(saved);
      return saved;
    } catch {
      return null;
    } finally {
      setBusy(false);
    }
  }, [onCommitted, refresh, setLiveLayout, settle]);

  const saveAs = useCallback(async (name: string) => (draft ? commit(forkLayout(draft, name.trim())) : null), [commit, draft]);
  const save = useCallback(async () => (draft && !draft.builtIn ? commit(draft) : null), [commit, draft]);
  const shelfEdits = useShelfEdits({ shelf, origin, setOrigin, open, settle });
  const dirty = useMemo(() => Boolean(draft) && !sameLayout(draft, origin), [draft, origin]);

  return {
    draft, apply: change, layouts: shelf.layouts, dirty, busy, setGlyphPack, open, save, saveAs,
    canUndo: history.canUndo, canRedo: history.canRedo, undo: history.undo, redo: history.redo, ...shelfEdits,
  };
};

export { useLayoutDraft };
