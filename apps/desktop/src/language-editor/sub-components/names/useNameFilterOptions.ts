/* @layer renderer-components @kind hook */
import { useMemo } from 'react';
import { useT } from '@drizztdourden08/brock-react';
import { ALL_CATEGORIES, CATEGORIES, useNamesWords } from '../../behavior/names';
import type { NamesView } from './names-pane.type';

const useNameFilterOptions = (list: NamesView['list']) => {
  const t = useT();
  const words = useNamesWords();

  const options = useMemo(() => {
    const labelled = (id: string, label: string) => ({
      value: id,
      label: t('language-names:category-count', { label, count: list.counts[id] ?? 0 }),
    });
    return [
      labelled(ALL_CATEGORIES, t('language-editor:names.all')),
      ...CATEGORIES.map((id) => labelled(id, words.list.categories[id])),
    ];
  }, [t, words, list.counts]);
  const toggles = useMemo(() => [
    { id: 'changed', label: t('language-editor:names.toggle.changed'), checked: list.toggles.changed },
    { id: 'problem', label: t('language-editor:names.toggle.problem'), checked: list.toggles.problem },
    { id: 'unused', label: t('language-editor:names.toggle.unused'), checked: list.toggles.unused },
  ], [t, list.toggles]);

  return { options, toggles };
};

export { useNameFilterOptions };
