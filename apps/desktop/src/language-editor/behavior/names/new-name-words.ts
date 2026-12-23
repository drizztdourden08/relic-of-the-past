/* @layer renderer-components @kind logic */
import type { I18n } from '@drizztdourden08/brock-core/i18n';
import type { NewNameFormWords } from '@rotp/design/packs';

const newNameWords = (t: I18n['t']): NewNameFormWords => ({
  name: t('language-editor:names.new-value'),
  key: t('language-editor:names.new-key'),
  keyHint: t('language-editor:names.new-key-hint'),
  add: t('language-editor:names.new-add'),
  cancel: t('language-editor:names.new-cancel'),
});

export { newNameWords };
