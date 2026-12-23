/* @layer renderer-components @kind hook */
import { useCallback, useMemo, useState } from 'react';
import { fieldById, readField } from '@rotp/game-core';
import { useT } from '@drizztdourden08/brock-react';
import { CHANGE_KEY, NO_FILTER, NO_PICKS } from '../FlagsTab.constants';
import type { FlagFilter, FlagMode, FlagRow, FlagSource, FlagsTabParams } from '../FlagsTab.type';
import { bitName } from './bit-name';
import { flagChange } from './flag-change';
import { flagRows } from './flag-rows';
import { sourceOfField } from './source-of-field';
import { visibleRows } from './visible-rows';

/** The state of the Flags tab: the list shown, its filter and the picked line of each list, with the edits a line takes. */
const useFlagsTab = ({ block, base, readOnly, focus, change }: FlagsTabParams) => {
  const t = useT();
  const [filter, setFilter] = useState<FlagFilter>(NO_FILTER);
  const [picks, setPicks] = useState(NO_PICKS);
  const [seen, setSeen] = useState<string | null>(null);

  if (focus !== seen) {
    setSeen(focus);
    const field = focus === null ? null : fieldById(focus);
    const asked = field === null ? null : sourceOfField(field);
    if (field !== null && asked !== null) {
      setFilter({ source: asked, text: '', mode: 'all' });
      setPicks((was) => ({ ...was, [asked]: field.id }));
    }
  }

  const { source, text, mode } = filter;
  const rows = useMemo(() => flagRows(source), [source, t]);
  const visible = useMemo(() => visibleRows(rows, text, mode, { block, base }), [rows, text, mode, block, base]);
  const current = useMemo(() => rows.find(({ key }) => key === picks[source]) ?? null, [rows, picks, source]);

  const write = useCallback((row: FlagRow, value: number, labelKey: string, bit?: string) => {
    const next = readOnly ? null : flagChange(block, row.field, value, labelKey, bit);
    if (next !== null) change(next);
  }, [readOnly, block, change]);

  const toggle = useCallback((row: FlagRow, mask: number) => {
    const value = readField(block, row.field);
    write(row, value ^ mask, (value & mask) === 0 ? CHANGE_KEY.on : CHANGE_KEY.off, bitName(row, mask));
  }, [block, write]);

  const fill = useCallback((row: FlagRow) => write(row, 2 ** row.bits - 1, CHANGE_KEY.fill), [write]);
  const reset = useCallback((row: FlagRow) => write(row, 0, CHANGE_KEY.reset), [write]);
  const pick = useCallback((row: FlagRow) => setPicks((was) => (was[row.source] === row.key ? was : { ...was, [row.source]: row.key })), []);
  const setSource = useCallback((next: FlagSource) => setFilter((was) => ({ ...was, source: next })), []);
  const setText = useCallback((next: string) => setFilter((was) => ({ ...was, text: next })), []);
  const setMode = useCallback((next: FlagMode) => setFilter((was) => ({ ...was, mode: next })), []);

  return { filter, visible, current, pick, toggle, fill, reset, setSource, setText, setMode };
};

export { useFlagsTab };
