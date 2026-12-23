/* @layer renderer-components @kind logic */
import type { I18n } from '@drizztdourden08/brock-core/i18n';
import type { EntryIssue } from '@rotp/languages';

const entryIssueText = (t: I18n['t'], issue: EntryIssue): string => {
  if (issue.kind === 'char-not-in-alphabet') return t('language-editor:issues.char', { ch: issue.ch });
  if (issue.kind === 'ref-unresolved') return t('language-editor:issues.ref-unresolved', { key: issue.key });
  return t('language-editor:issues.ref-unknown-form', { key: issue.key, form: issue.form });
};

export { entryIssueText };
