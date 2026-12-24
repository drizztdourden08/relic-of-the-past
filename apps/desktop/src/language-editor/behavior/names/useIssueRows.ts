/* @layer renderer-components @kind hook */
import { useMemo } from 'react';
import type { FitResult } from '@rotp/languages';
import type { FitReportRow } from '@rotp/design/packs';
import type { I18n } from '@drizztdourden08/brock-core/i18n';
import { useT } from '@drizztdourden08/brock-react';
import { issueText } from '../entry-words';
import { fitStatusText } from './fit-status-text';
import { FIT_TONES, ISSUE_ROW_CAP } from './names.constants';
import type { IssueNames, IssueRowsParams } from './names.type';

const labelsOf = ({ names }: IssueNames, keys: string[]): string => (
  keys.map((key) => names.index.get(key)?.declaration.label ?? key).join(', ')
);

const writtenLabelsOf = (t: I18n['t'], { names, packed }: IssueNames, keys: string[]): string => (
  keys.map((key) => {
    const label = names.index.get(key)?.declaration.label ?? key;
    const from = packed.get(key);
    return from ? `${label} (${t('language-names:pack.row', from)})` : label;
  }).join(', ')
);

const fitRow = (t: I18n['t'], names: IssueNames, fit: FitResult, at: number): FitReportRow => {
  const entryId = 'entryId' in fit.where ? fit.where.entryId : null;
  return {
    id: `fit-${at}`,
    where: 'entryId' in fit.where
      ? t('language-editor:names.line', { id: fit.where.entryId })
      : t('language-editor:issues.menu-slot', { slot: fit.where.menuSlot }),
    problem: fitStatusText(t, fit.status, fit.detail ?? null),
    tone: FIT_TONES[fit.status],
    names: writtenLabelsOf(t, names, fit.names),
    entryId,
  };
};

const useIssueRows = ({ issues, fits, names, packed }: IssueRowsParams) => {
  const t = useT();
  return useMemo(() => {
    const rows: FitReportRow[] = [];
    const shown = { names, packed };
    for (const [id, found] of Object.entries(issues)) {
      found.forEach((issue, at) => rows.push({
        id: `issue-${id}-${at}`,
        where: t('language-editor:names.line', { id: Number(id) }),
        problem: issueText(t, issue),
        tone: 'danger',
        names: 'key' in issue ? labelsOf(shown, [issue.key]) : '',
        entryId: Number(id),
      }));
    }
    fits.forEach((fit, at) => rows.push(fitRow(t, shown, fit, at)));
    const problems = rows.filter((row) => row.tone === 'danger' || row.tone === 'warning').length;
    return { rows: rows.slice(0, ISSUE_ROW_CAP), hidden: Math.max(0, rows.length - ISSUE_ROW_CAP), total: problems };
  }, [t, issues, fits, names, packed]);
};

export { useIssueRows };
