/* @layer renderer-components @kind hook */
import { useT, useText } from '@drizztdourden08/brock-react';
import type { NamePack } from '@rotp/languages';
import { META_FIELDS } from '../../../NamesPackPage.constants';
import type { CellIssue } from '../../../behavior/pack-cells.type';
import { META_LABELS } from '../PackHeader.constants';
import { useMetaProblem } from './useMetaProblem';

const usePackReason = (pack: NamePack, issues: CellIssue[]): string | null => {
  const t = useT();
  const textOf = useText();
  const problemOf = useMetaProblem();

  for (const field of META_FIELDS) {
    const reason = problemOf(pack, field);
    if (reason !== null) return t('language-names:blocked', { name: textOf(META_LABELS[field]), reason });
  }
  return issues.find(({ waiting }) => waiting)?.text ?? null;
};

export { usePackReason };
