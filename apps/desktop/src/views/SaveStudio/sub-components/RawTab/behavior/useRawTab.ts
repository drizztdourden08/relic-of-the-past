/* @layer renderer-components @kind hook */
import { useCallback, useMemo, useState } from 'react';
import { useT } from '@drizztdourden08/brock-react';
import { NO_FILTER } from '../RawTab.constants';
import type { RawEntry, RawFilter, RawPick, RawTabParams, RawView } from '../RawTab.type';
import { keptOffsets } from './kept-offsets';
import { markedOffsets } from './marked-offsets';
import { pickOfFocus } from './pick-of-focus';
import { rawChange } from './raw-change';
import { rawEntry } from './raw-entry';
import { rawRows } from './raw-rows';
import { visibleEntries } from './visible-entries';

/** The state of the Raw tab: the selected byte, the filter and the view, with the catalogue the filter keeps. */
const useRawTab = ({ block, base, readOnly, warnings, focus, change }: RawTabParams) => {
  const t = useT();
  const [pick, setPick] = useState<RawPick | null>(null);
  const [seen, setSeen] = useState<string | null>(null);
  const [filter, setFilter] = useState<RawFilter>(NO_FILTER);
  const [view, setView] = useState<RawView>('hex');

  if (focus !== seen) {
    setSeen(focus);
    const asked = pickOfFocus(focus);
    if (asked !== null) setPick(asked);
  }

  const entries = useMemo(() => rawRows(block.length).map(rawEntry), [block.length, t]);
  const visible = useMemo(() => visibleEntries(entries, filter, { block, base }), [entries, filter, block, base]);
  const kept = useMemo(() => (visible === entries ? null : keptOffsets(visible)), [visible, entries]);
  const marked = useMemo(() => markedOffsets(warnings), [warnings]);

  const select = useCallback((offset: number) => {
    setPick((was) => (was?.offset === offset ? was : { offset, fieldId: null }));
  }, []);

  const pickEntry = useCallback(({ offset, field }: RawEntry) => setPick({ offset, fieldId: field?.id ?? null }), []);

  const edit = useCallback((offset: number, value: number) => {
    const next = readOnly ? null : rawChange(block, offset, value);
    if (next !== null) change(next);
  }, [readOnly, block, change]);

  const setText = useCallback((text: string) => setFilter((was) => ({ ...was, text })), []);
  const setMode = useCallback((mode: RawFilter['mode']) => setFilter((was) => ({ ...was, mode })), []);

  return { pick, filter, view, visible, kept, marked, select, pickEntry, edit, setText, setMode, setView };
};

export { useRawTab };
