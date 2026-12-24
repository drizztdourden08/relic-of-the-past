/* @layer renderer-components @kind logic */
import type { I18n } from '@drizztdourden08/brock-core/i18n';
import type { NamesListWords } from '@rotp/design/packs';

const namesListWords = (t: I18n['t']): NamesListWords => ({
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
    absent: t('language-editor:names.state.absent'),
  },
  was: (text) => t('language-editor:names.was', { text }),
  usesOf: (lines, slots) => (
    slots > 0 ? t('language-editor:names.uses-menu', { lines }) : t('language-editor:names.uses', { lines })
  ),
});

export { namesListWords };
