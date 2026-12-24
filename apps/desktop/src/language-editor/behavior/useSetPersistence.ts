/* @layer renderer-components @kind hook */
import { useCallback, useEffect, useRef, useState } from 'react';
import type { LanguageSet } from '@rotp/languages';
import { SAVE_DEBOUNCE_MS } from './set-persistence.constants';
import { pendingSets } from './persistence/pending-sets';
import { savePendingSet } from './persistence/save-pending-set';
import { useKeepOnLeave } from './persistence/useKeepOnLeave';
import { useTextBuild } from './persistence/useTextBuild';

const useSetPersistence = () => {
  const [dirty, setDirty] = useState(false);
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState<string | null>(null);
  const current = useRef<string | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const live = useRef(true);
  const { building, buildError, build, clear } = useTextBuild();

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
    clear();
    arm();
  }, [arm, clear]);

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
    clear();
    if (waiting) arm();
  }, [arm, clear]);

  const saveNow = useCallback(async (): Promise<void> => {
    await run();
    const id = current.current;
    if (live.current && id !== null && pendingSets.get(id) === null) await build(id);
  }, [run, build]);

  const flush = useCallback(() => { void run(); }, [run]);
  useKeepOnLeave(flush);

  useEffect(() => {
    live.current = true;
    return () => { live.current = false; };
  }, []);

  return {
    dirty, saving: saving || building, saveError: saveError ?? buildError, markEdited, reset, saveNow,
  };
};

export { useSetPersistence };
