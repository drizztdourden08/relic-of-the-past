/* @layer renderer-components @kind hook */
import { useMemo } from 'react';
import type {
  NameCategoryNavWords, NameFitPreviewWords, NameFormsCardWords, NameValuesGridWords, NamesListWords,
} from '@rotp/design/packs';
import { useT } from '@drizztdourden08/brock-react';

type NamesWords = {
  list: NamesListWords;
  nav: NameCategoryNavWords;
  values: NameValuesGridWords;
  forms: NameFormsCardWords;
  preview: NameFitPreviewWords;
};

const useNamesWords = (): NamesWords => {
  const t = useT();
  return useMemo<NamesWords>(() => ({
    list: {
      name: t('language-editor:names.col.name'),
      category: t('language-editor:names.col.category'),
      value: t('language-editor:names.col.value'),
      menu: t('language-editor:names.col.menu'),
      uses: t('language-editor:names.col.uses'),
      state: t('language-editor:names.col.state'),
      empty: t('language-editor:names.empty'),
      categories: {
        character: t('language-editor:names.category.character'),
        item: t('language-editor:names.category.item'),
        place: t('language-editor:names.category.place'),
        creature: t('language-editor:names.category.creature'),
        term: t('language-editor:names.category.term'),
        custom: t('language-editor:names.category.custom'),
      },
      states: {
        original: t('language-editor:names.state.original'),
        changed: t('language-editor:names.state.changed'),
        problem: t('language-editor:names.state.problem'),
        unused: t('language-editor:names.state.unused'),
      },
      was: (text) => t('language-editor:names.was', { text }),
      usesOf: (lines, slots) => (
        slots > 0 ? t('language-editor:names.uses-menu', { lines }) : t('language-editor:names.uses', { lines })
      ),
    },
    nav: {
      search: t('language-editor:names.search'),
      categories: t('language-editor:names.categories'),
      show: t('language-editor:names.show'),
    },
    values: {
      name: t('language-editor:names.field.name'),
      gender: t('language-editor:names.field.gender'),
      number: t('language-editor:names.field.number'),
      elides: t('language-editor:names.field.elides'),
      menu: t('language-editor:names.field.menu'),
      unset: t('language-editor:names.unset'),
      genders: {
        m: t('language-editor:names.gender.m'),
        f: t('language-editor:names.gender.f'),
        n: t('language-editor:names.gender.n'),
      },
      numbers: {
        sg: t('language-editor:names.number.sg'),
        pl: t('language-editor:names.number.pl'),
      },
    },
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
    },
  }), [t]);
};

export { useNamesWords };
export type { NamesWords };
