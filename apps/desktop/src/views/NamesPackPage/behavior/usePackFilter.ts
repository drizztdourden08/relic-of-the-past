/* @layer renderer-components @kind hook */
import { useCallback, useMemo, useState } from 'react';
import { useT } from '@drizztdourden08/brock-react';
import type { NamePack } from '@rotp/languages';
import { ALL_CATEGORIES, CATEGORIES, useNamesWords } from '@app/language-editor/behavior/names';
import { packRows } from './pack-rows';
import { shownPackRows } from './shown-pack-rows';

const usePackFilter = (pack: NamePack) => {
  const t = useT();
  const { categories } = useNamesWords().list;
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<string>(ALL_CATEGORIES);

  const reset = useCallback(() => {
    setQuery('');
    setCategory(ALL_CATEGORIES);
  }, []);

  const all = useMemo(() => packRows(pack), [pack]);
  const rows = useMemo(() => shownPackRows(all, query, category), [all, query, category]);
  const options = useMemo(() => [
    { value: ALL_CATEGORIES, label: t('language-editor:names.all') },
    ...CATEGORIES.map((id) => ({ value: id, label: categories[id] })),
  ], [t, categories]);

  return { rows, query, setQuery, category, setCategory, options, reset };
};

export { usePackFilter };
