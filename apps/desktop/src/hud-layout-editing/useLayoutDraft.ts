/* @layer renderer-components @kind hook */
import { useCallback, useEffect, useMemo, useState } from 'react';
import { forkLayout, resolveStoredLayout, saveCustomLayout } from '@app/hud/layout-document-io';
import { adoptGlyphSets } from '@app/hud/hud-pack-actions';
import { useDraftHistory } from './useDraftHistory';
import { useLayoutShelf } from './useLayoutShelf';
import { useShelfEdits } from './useShelfEdits';
import type { HudLayout } from '@rotp/hud';
import type { LayoutDraft } from './layout-draft.type';

const sameLayout = (a: HudLayout | null, b: HudLayout | null): boolean =>
  JSON.stringify(a) === JSON.stringify(b);

const useLayoutDraft = (layoutId: string, onCommitted?: (layout: HudLayout, openedFrom: string | null) => void): LayoutDraft => {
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
      onCommitted?.(saved, origin?.id ?? null);
      return saved;
    } catch {
      return null;
    } finally {
      setBusy(false);
    }
  }, [onCommitted, origin, refresh, settle]);

  const saveAs = useCallback(
    async (name: string) => (draft ? commit(await adoptGlyphSets(forkLayout(draft, name.trim()))) : null),
    [commit, draft],
  );
  const save = useCallback(async () => (draft && !draft.builtIn ? commit(draft) : null), [commit, draft]);
  const shelfEdits = useShelfEdits({ shelf, origin, setOrigin, open, settle });
  const dirty = useMemo(() => Boolean(draft) && !sameLayout(draft, origin), [draft, origin]);

  return {
    draft, apply: change, layouts: shelf.layouts, refreshLayouts: refresh, dirty, busy, setGlyphPack, open, save, saveAs,
    canUndo: history.canUndo, canRedo: history.canRedo, undo: history.undo, redo: history.redo, ...shelfEdits,
  };
};

export { useLayoutDraft };
