/* @layer renderer-components @kind hook */
import { useCallback, useMemo, useRef, useState } from 'react';
import { useEntryView } from '@rotp/design/packs';
import type { EntryViewMode } from '@rotp/design/packs';
import type { EntryOpenParams, EntryOpenState } from './entry-open.type';

const useEntryOpen = ({ work }: EntryOpenParams): EntryOpenState => {
  const view = useEntryView();
  const [selected, setSelected] = useState<number | null>(null);

  const live = useRef({ view, work });
  live.current = { view, work };

  const open = useCallback((id: number) => {
    const { view: shown, work: lines } = live.current;
    shown.open(id);
    if ((lines[id]?.tokens ?? null) !== null) shown.setMode(id, 'edit');
    setSelected(id);
  }, []);

  const close = useCallback((id: number) => {
    live.current.view.close(id);
    setSelected((current) => (current === id ? null : current));
  }, []);

  const setMode = useCallback((id: number, mode: EntryViewMode) => {
    live.current.view.setMode(id, mode);
    setSelected(id);
  }, []);

  return useMemo(
    () => ({ view, selected, open, close, setMode }),
    [view, selected, open, close, setMode],
  );
};

export { useEntryOpen };
