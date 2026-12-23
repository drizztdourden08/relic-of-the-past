/* @layer renderer-components @kind hook */
import { useCallback, useEffect, useRef, useState } from 'react';
import type { LanguageSet } from '@rotp/languages';
import { SAVE_DEBOUNCE_MS } from './set-persistence.constants';
import { pendingSets } from './persistence/pending-sets';
import { savePendingSet } from './persistence/save-pending-set';
import { useKeepOnLeave } from './persistence/useKeepOnLeave';

const useSetPersistence = () => {
  const [dirty, setDirty] = useState(false);
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState<string | null>(null);
  const current = useRef<string | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const live = useRef(true);

  const run = useCallback(async (): Promise<void> => {
    clearTimeout(timer.current);
    const id = current.current;
    if (id === null) return;
    if (live.current && pendingSets.get(id) !== null) { setSaving(true); setSaveError(null); }
    const failure = await savePendingSet(id);
    if (!live.current || current.current !== id) return;
    setSaving(false);
    setSaveError(failure);
    setDirty(pendingSets.get(id) !== null);
  }, []);

  const arm = useCallback(() => {
    clearTimeout(timer.current);
    timer.current = setTimeout(() => { void run(); }, SAVE_DEBOUNCE_MS);
  }, [run]);

  const markEdited = useCallback((next: LanguageSet) => {
    pendingSets.put(next);
    setDirty(true);
    arm();
  }, [arm]);

  const reset = useCallback((loaded: LanguageSet | null) => {
    clearTimeout(timer.current);
    const before = current.current;
    const next = loaded?.id ?? null;
    if (before !== null && before !== next) void savePendingSet(before);
    current.current = next;
    const waiting = next !== null && pendingSets.get(next) !== null;
    setDirty(waiting);
    setSaving(false);
    setSaveError(null);
    if (waiting) arm();
  }, [arm]);

  const flush = useCallback(() => { void run(); }, [run]);
  useKeepOnLeave(flush);

  useEffect(() => {
    live.current = true;
    return () => { live.current = false; };
  }, []);

  return { dirty, saving, saveError, markEdited, reset, saveNow: run };
};

export { useSetPersistence };
