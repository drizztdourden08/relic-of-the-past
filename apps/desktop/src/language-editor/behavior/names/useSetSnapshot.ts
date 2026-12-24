/* @layer renderer-components @kind hook */
import { useCallback, useEffect, useRef, useState } from 'react';
import { renamedSince, undoTextChange } from '@rotp/languages';
import type { LanguageSet, SetNameVariable, TextChange } from '@rotp/languages';
import { keepSetCopy } from '@app/storage/languages-store';
import { errorMessage } from '@app/storage/error-message';
import type { SetApply } from '../set-edits.type';
import type { SetSnapshot, SnapshotChange } from './names.type';

const useSetSnapshot = (set: LanguageSet | null, apply: SetApply): SetSnapshot => {
  const [undoable, setUndoable] = useState<string | null>(null);
  const [failure, setFailure] = useState<string | null>(null);
  const [renamed, setRenamed] = useState<SetNameVariable[] | null>(null);
  const last = useRef<TextChange | null>(null);
  const id = set?.id ?? null;

  const dismiss = useCallback(() => {
    last.current = null;
    setUndoable(null);
    setFailure(null);
    setRenamed(null);
  }, []);

  useEffect(() => dismiss(), [id, dismiss]);

  const change: SnapshotChange = useCallback(async (reason, next) => {
    if (!set) return false;
    try {
      await keepSetCopy(set, reason);
    } catch (err) {
      setFailure(errorMessage(err));
      return false;
    }
    setFailure(null);
    apply((before) => {
      const after = next(before);
      last.current = { before, after };
      return after;
    });
    setUndoable(reason);
    return true;
  }, [set, apply]);

  const undoKeeping = useCallback((names: readonly SetNameVariable[]) => {
    const done = last.current;
    if (!done) return;
    const keep = new Set(names.map((name) => name.key));
    apply((from) => undoTextChange(from, done, keep));
    dismiss();
  }, [apply, dismiss]);

  const undo = useCallback(() => {
    if (!set || !last.current) return;
    const names = renamedSince(set, last.current);
    if (names.length > 0) setRenamed(names);
    else undoKeeping(names);
  }, [set, undoKeeping]);

  const cancelUndo = useCallback(() => setRenamed(null), []);

  return { undoable, failure, renamed, change, undo, undoKeeping, cancelUndo, dismiss };
};

export { useSetSnapshot };
