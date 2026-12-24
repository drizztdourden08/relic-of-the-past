/* @layer renderer-components @kind hook */
import { useCallback, useMemo, useState } from 'react';
import { filterNameRows, nameRowsOf } from '@rotp/design/packs';
import { withNewName } from '../language-set-edits';
import { nameKeyOf } from './name-key-of';
import { ALL_CATEGORIES, CATEGORIES, NEW_KEY_PATTERN } from './names.constants';
import { NO_TOGGLES } from './names-tab.constants';
import type { Toggles } from './names-tab.type';
import type { NamesTabParams } from './names.type';

const useNamesTab = (params: NamesTabParams) => {
  const { names, uses, problems, found, apply } = params;
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<string>(ALL_CATEGORIES);
  const [toggles, setToggles] = useState<Toggles>(NO_TOGGLES);
  const [selectedKey, setSelectedKey] = useState<string | null>(null);

  const rows = useMemo(
    () => nameRowsOf({ index: names.index, rules: names.rules, used: uses.counts, problems, found }),
    [names, uses, problems, found],
  );
  const shown = useMemo(
    () => filterNameRows(rows, { query, category, ...toggles }),
    [rows, query, category, toggles],
  );
  const counts = useMemo(() => {
    const byCategory: Record<string, number> = { [ALL_CATEGORIES]: rows.length };
    for (const id of CATEGORIES) byCategory[id] = 0;
    for (const row of rows) byCategory[row.category] = (byCategory[row.category] ?? 0) + 1;
    return byCategory;
  }, [rows]);

  const toggle = useCallback((id: string, checked: boolean) => {
    setToggles((current) => ({ ...current, [id]: checked }));
  }, []);

  const keyState = useCallback((key: string): 'ok' | 'shape' | 'taken' => {
    if (!NEW_KEY_PATTERN.test(key)) return 'shape';
    return names.index.has(key) ? 'taken' : 'ok';
  }, [names]);

  const keyFor = useCallback(
    (text: string): string => nameKeyOf(text, (key) => names.index.has(key)),
    [names],
  );

  const create = useCallback((key: string, text: string) => {
    apply((from) => withNewName(from, key, text));
    setSelectedKey(key);
  }, [apply]);

  const back = useCallback(() => setSelectedKey(null), []);
  const selected = selectedKey !== null && names.index.has(selectedKey) ? selectedKey : null;

  return {
    rows: shown, total: rows.length, counts, query, category, toggles, selectedKey: selected,
    setQuery, setCategory, toggle, select: setSelectedKey, back, keyFor, keyState, create,
  };
};

export { useNamesTab };
