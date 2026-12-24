/* @layer renderer-components @kind logic */
import type { I18n } from '@drizztdourden08/brock-core/i18n';
import type { NameValuesGridWords } from '@rotp/design/packs';

const nameValuesWords = (t: I18n['t']): NameValuesGridWords => ({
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
});

export { nameValuesWords };
