/* @layer renderer-components @kind component */
import { useCallback } from 'react';
import { useT } from '@drizztdourden08/brock-react';
import { InlineEdit } from '@drizztdourden08/tessera/composites';
import { useNameCheck } from '../../../behavior/useNameCheck';
import { withNameValue } from '../../../edits/with-name-value';
import type { PackValueCellProps } from '../PackTable.type';

const PackValueCell = ({ row, language, original, readOnly, onChange }: PackValueCellProps) => {
  const t = useT();
  const check = useNameCheck();
  const { key, label, values } = row;
  const validate = useCallback((text: string) => (text === '' ? undefined : check(text) ?? undefined), [check]);
  const commit = useCallback(
    (text: string) => onChange((from) => withNameValue(from, language, key, text)),
    [onChange, language, key],
  );

  return (
    <InlineEdit
      dense
      className="pack-table__cell"
      value={values[language.key] ?? ''}
      label={t('language-names:page.cell', { name: label, language: language.label })}
      placeholder={original === '' ? t('language-names:page.cell-empty') : original}
      disabled={readOnly}
      validate={validate}
      onCommit={commit}
    />
  );
};

export { PackValueCell };
