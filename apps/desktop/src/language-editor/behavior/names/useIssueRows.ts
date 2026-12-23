/* @layer renderer-components @kind hook */
import { useMemo } from 'react';
import type { EntryIssue, FitResult } from '@rotp/languages';
import type { FitReportRow, SetNames } from '@rotp/design/packs';
import type { I18n } from '@drizztdourden08/brock-core/i18n';
import { useT } from '@drizztdourden08/brock-react';
import type { EntryIssueMap } from '../../language-editor.type';
import { fitStatusText } from './fit-status-text';
import { FIT_TONES, ISSUE_ROW_CAP } from './names.constants';

const issueText = (t: I18n['t'], issue: EntryIssue): string => {
  if (issue.kind === 'char-not-in-alphabet') return t('language-editor:issues.char', { ch: issue.ch });
  if (issue.kind === 'ref-unresolved') return t('language-editor:issues.ref-unresolved', { key: issue.key });
  return t('language-editor:issues.ref-unknown-form', { key: issue.key, form: issue.form });
};

const labelsOf = (names: SetNames, keys: string[]): string => (
  keys.map((key) => names.index.get(key)?.declaration.label ?? key).join(', ')
);

const fitRow = (t: I18n['t'], names: SetNames, fit: FitResult, at: number): FitReportRow => {
  const entryId = 'entryId' in fit.where ? fit.where.entryId : null;
  return {
    id: `fit-${at}`,
    where: 'entryId' in fit.where
      ? t('language-editor:names.line', { id: fit.where.entryId })
      : t('language-editor:issues.menu-slot', { slot: fit.where.menuSlot }),
    problem: fitStatusText(t, fit.status, fit.detail ?? null),
    tone: FIT_TONES[fit.status],
    names: labelsOf(names, fit.names),
    entryId,
  };
};

const useIssueRows = (issues: EntryIssueMap, fits: FitResult[], names: SetNames) => {
  const t = useT();
  return useMemo(() => {
    const rows: FitReportRow[] = [];
    for (const [id, found] of Object.entries(issues)) {
      found.forEach((issue, at) => rows.push({
        id: `issue-${id}-${at}`,
        where: t('language-editor:names.line', { id: Number(id) }),
        problem: issueText(t, issue),
        tone: 'danger',
        names: 'key' in issue ? labelsOf(names, [issue.key]) : '',
        entryId: Number(id),
      }));
    }
    fits.forEach((fit, at) => rows.push(fitRow(t, names, fit, at)));
    return { rows: rows.slice(0, ISSUE_ROW_CAP), hidden: Math.max(0, rows.length - ISSUE_ROW_CAP), total: rows.length };
  }, [t, issues, fits, names]);
};

export { useIssueRows };
