/* @layer renderer-components @kind hook */
import { useMemo } from 'react';
import { useT } from '@drizztdourden08/brock-react';
import { previewWords } from '../entry-words';
import { nameValuesWords } from './name-values-words';
import { namesListWords } from './names-list-words';
import type { NamesWords } from './names-words.type';

const useNamesWords = (): NamesWords => {
  const t = useT();
  return useMemo<NamesWords>(() => ({
    list: namesListWords(t),
    nav: {
      search: t('language-editor:names.search'),
      categories: t('language-editor:names.categories'),
      show: t('language-editor:names.show'),
    },
    values: nameValuesWords(t),
    forms: {
      title: t('language-editor:names.forms.title'),
      hint: t('language-editor:names.forms.hint'),
      derived: t('language-editor:names.forms.derived'),
      overridden: t('language-editor:names.forms.overridden'),
    },
    preview: {
      title: t('language-editor:names.preview.title'),
      previous: t('language-editor:names.preview.previous'),
      next: t('language-editor:names.preview.next'),
      noLines: t('language-editor:names.preview.none'),
      menu: t('language-editor:names.preview.menu'),
      screen: previewWords(t),
    },
  }), [t]);
};

export { useNamesWords };
