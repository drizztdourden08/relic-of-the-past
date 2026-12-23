/* @layer renderer-components @kind hook */
import { useMemo } from 'react';
import type { EntryRowParams } from './entry-row.type';

const useEntryRow = (params: Pick<EntryRowParams, 'entry' | 'text' | 'work'>) => {
  const { entry, text, work: { tokens: drafted } } = params;

  const layout = useMemo(
    () => (drafted === null ? text.layoutFor(entry) : text.layoutOf(drafted)),
    [entry, text, drafted],
  );
  const shown = useMemo(() => {
    const read = text.readOf(drafted ?? entry.tokens);
    return read === entry.tokens ? entry : { ...entry, tokens: read };
  }, [entry, text, drafted]);

  return { layout, shown };
};

export { useEntryRow };
