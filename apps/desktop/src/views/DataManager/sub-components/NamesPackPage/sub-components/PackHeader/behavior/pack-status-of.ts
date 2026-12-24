/* @layer renderer-components @kind logic */
import type { I18n } from '@drizztdourden08/brock-core/i18n';
import type { PackStatus, PackStatusFacts } from '../PackHeader.type';

const packStatusOf = (t: I18n['t'], facts: PackStatusFacts): PackStatus | null => {
  const { draft, reason, exportStatus, readOnly } = facts;
  if (draft.error !== null) return { tone: 'danger', text: draft.error };
  if (draft.unkept) return { tone: 'danger', text: t('language-editor:save-status.not-kept') };
  if (reason !== null) return { tone: 'danger', text: reason };
  if (draft.dirty) return { tone: 'warning', text: t('language-names:page.unsaved') };
  if (exportStatus !== null) return { tone: 'info', text: exportStatus };
  return readOnly ? null : { tone: 'success', text: t('language-names:page.saved') };
};

export { packStatusOf };
