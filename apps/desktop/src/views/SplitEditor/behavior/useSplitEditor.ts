/* @layer renderer-components @kind hook */
import { useCallback, useEffect, useState } from 'react';
import { activeListOf, listSetEdits } from '@rotp/run-record';
import type { SplitLists } from '@rotp/run-record';
import { loadSplitLists, saveSplitLists } from '@app/storage/split-lists-store';
import type { ListsChange, SplitEditorState, SplitsChange } from '../SplitEditor.type';

const useSplitEditor = (open: boolean): SplitEditorState => {
  const [draft, setDraft] = useState<SplitLists | null>(null);

  useEffect(() => {
    if (!open) return undefined;
    let live = true;
    void loadSplitLists().then((kept) => {
      if (live) setDraft(kept);
    });
    return () => {
      live = false;
    };
  }, [open]);

  const edit = useCallback((change: ListsChange) => {
    setDraft((kept) => (kept === null ? null : change(kept)));
  }, []);

  const editSplits = useCallback((change: SplitsChange) => {
    edit((kept) => listSetEdits.update(kept, { splits: change(activeListOf(kept).splits) }));
  }, [edit]);

  const save = useCallback(async () => {
    if (draft !== null) await saveSplitLists(draft);
  }, [draft]);

  return { draft, edit, editSplits, save };
};

export { useSplitEditor };
