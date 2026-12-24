/* @layer renderer-components @kind component */
import { useCallback } from 'react';
import { useT } from '@drizztdourden08/brock-react';
import type { PackValueCellProps } from '../PackTable.type';
import { PackTextCell } from './PackTextCell';

const PackValueCell = ({ row, language, original, cells, readOnly }: PackValueCellProps) => {
  const t = useT();
  const { key, label, values } = row;
  const { draftOf, issueOf, write } = cells;
  const place = { key, language: language.key };
  const commit = useCallback((text: string) => write({ key, language: language.key, text }), [write, key, language]);

  return (
    <PackTextCell
      value={draftOf(place) ?? values[language.key] ?? ''}
      label={t('language-names:page.cell', { name: label, language: language.label })}
      placeholder={original === '' ? t('language-names:page.cell-empty') : original}
      issue={issueOf(place)}
      disabled={readOnly}
      onCommit={commit}
    />
  );
};

export { PackValueCell };
