/* @layer renderer-components @kind hook */
import { useCallback, useEffect, useState } from 'react';
import type { LanguageSet } from '@rotp/languages';
import { keepSetCopy, readSetCopy } from '@app/storage/languages-store';
import { errorMessage } from '@app/storage/error-message';
import { withKeptParts } from '../language-set-edits';
import type { SetApply } from '../set-edits.type';
import type { SetSnapshot, SnapshotChange } from './names.type';

/* Every bulk change keeps a copy of the set first. A copy that cannot be written stops the change. */
const useSetSnapshot = (set: LanguageSet | null, apply: SetApply): SetSnapshot => {
  const [undoable, setUndoable] = useState<string | null>(null);
  const [failure, setFailure] = useState<string | null>(null);
  const id = set?.id ?? null;

  useEffect(() => {
    setUndoable(null);
    setFailure(null);
  }, [id]);

  const change: SnapshotChange = useCallback(async (reason, next) => {
    if (!set) return false;
    try {
      await keepSetCopy(set, reason);
    } catch (err) {
      setFailure(errorMessage(err));
      return false;
    }
    setFailure(null);
    apply(next);
    setUndoable(reason);
    return true;
  }, [set, apply]);

  const undo = useCallback(async () => {
    if (id === null) return;
    try {
      const copy = await readSetCopy(id);
      if (!copy) return;
      apply((from) => withKeptParts(from, copy.parts));
      setUndoable(null);
    } catch (err) {
      setFailure(errorMessage(err));
    }
  }, [id, apply]);

  const dismiss = useCallback(() => {
    setUndoable(null);
    setFailure(null);
  }, []);

  return { undoable, failure, change, undo, dismiss };
};

export { useSetSnapshot };
