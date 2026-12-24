/* @layer renderer-components @kind constants */
import { msg } from '@drizztdourden08/brock-core/i18n';
import type { Message } from '@drizztdourden08/brock-core/i18n';

const FORM_LABELS: Record<string, Message | undefined> = {
  base: msg('language-editor:names.form.base'),
  plural: msg('language-editor:names.form.plural'),
  nom: msg('language-editor:names.form.nom'),
  akk: msg('language-editor:names.form.akk'),
  dat: msg('language-editor:names.form.dat'),
  gen: msg('language-editor:names.form.gen'),
};

export { FORM_LABELS };
