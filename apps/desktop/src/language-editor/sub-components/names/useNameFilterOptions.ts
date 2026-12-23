/* @layer renderer-components @kind hook */
import { useMemo } from 'react';
import { useT } from '@drizztdourden08/brock-react';
import { ALL_CATEGORIES, CATEGORIES, useNamesWords } from '../../behavior/names';
import type { NamesView } from './names-pane.type';

const useNameFilterOptions = (list: NamesView['list']) => {
  const t = useT();
  const words = useNamesWords();

  const options = useMemo(() => [
    { id: ALL_CATEGORIES, label: t('language-editor:names.all'), count: list.counts[ALL_CATEGORIES] ?? 0 },
    ...CATEGORIES.map((id) => ({ id, label: words.list.categories[id], count: list.counts[id] ?? 0 })),
  ], [t, words, list.counts]);
  const toggles = useMemo(() => [
    { id: 'changed', label: t('language-editor:names.toggle.changed'), checked: list.toggles.changed },
    { id: 'problem', label: t('language-editor:names.toggle.problem'), checked: list.toggles.problem },
    { id: 'unused', label: t('language-editor:names.toggle.unused'), checked: list.toggles.unused },
  ], [t, list.toggles]);

  return { options, toggles };
};

export { useNameFilterOptions };
