/* @layer renderer-components @kind hook */
import { useCallback, useMemo, useRef } from 'react';
import { savedLine, updateLine, useSetLineWork } from './line-work';
import type { UnsavedLines, UnsavedLinesParams } from './unsaved-lines.type';

const useUnsavedLines = (params: UnsavedLinesParams): UnsavedLines => {
  const { set, readOnly } = params;
  const setId = set === null || readOnly ? null : set.id;
  const work = useSetLineWork(setId);
  const dialogue = set?.dialogue;

  const unsaved = useMemo(
    () => (dialogue ?? []).flatMap(({ id }) => {
      const tokens = work[id]?.tokens ?? null;
      return tokens === null ? [] : [{ id, tokens }];
    }),
    [dialogue, work],
  );

  const live = useRef({ ...params, setId, unsaved });
  live.current = { ...params, setId, unsaved };

  const saveNow = useCallback(async (): Promise<void> => {
    const { setId: target, unsaved: lines, text, setEntryTokens, saveSet } = live.current;
    for (const { id, tokens } of target === null ? [] : lines) {
      if (target === null || text.layoutOf(tokens).rows.some((row) => row.overflow)) continue;
      setEntryTokens(id, tokens);
      updateLine({ setId: target, entryId: id, change: savedLine });
    }
    await saveSet();
  }, []);

  return { work, unsavedLines: unsaved.length, saveNow };
};

export { useUnsavedLines };
