/* @layer renderer-components @kind component */
import { useCallback } from 'react';
import { useT } from '@drizztdourden08/brock-react';
import { InlineEdit } from '@drizztdourden08/tessera/composites';
import { Box, Text } from '@drizztdourden08/tessera/primitives';
import { useNameCheck } from '../../../behavior/useNameCheck';
import { withVariableLabel } from '../../../edits/with-variable-label';
import type { PackLabelCellProps } from '../PackTable.type';

const PackLabelCell = ({ row, readOnly, onChange }: PackLabelCellProps) => {
  const t = useT();
  const check = useNameCheck();
  const { key, label, custom } = row;
  const validate = useCallback((text: string) => check(text) ?? undefined, [check]);
  const commit = useCallback((text: string) => onChange((from) => withVariableLabel(from, key, text)), [onChange, key]);

  return (
    <Box className="pack-table__label">
      {custom && !readOnly ? (
        <InlineEdit dense className="pack-table__cell" value={label} label={t('language-editor:names.new-value')}
          validate={validate} onCommit={commit} />
      ) : (
        <Text as="span" title={label}>{label}</Text>
      )}
      <Text as="span" variant="caption" tone="faint" mono title={key}>{key}</Text>
    </Box>
  );
};

export { PackLabelCell };
