/* @layer renderer-components @kind component */
import { useCallback } from 'react';
import { useT } from '@drizztdourden08/brock-react';
import { Box, Text } from '@drizztdourden08/tessera/primitives';
import { LABEL_CELL } from '../../../NamesPackPage.constants';
import type { PackLabelCellProps } from '../PackTable.type';
import { PackTextCell } from './PackTextCell';

const PackLabelCell = ({ row, cells, readOnly }: PackLabelCellProps) => {
  const t = useT();
  const { key, label, custom } = row;
  const { draftOf, issueOf, write } = cells;
  const place = { key, language: LABEL_CELL };
  const commit = useCallback((text: string) => write({ key, language: LABEL_CELL, text }), [write, key]);

  return (
    <Box className="pack-table__label">
      {custom && !readOnly ? (
        <PackTextCell value={draftOf(place) ?? label} label={t('language-editor:names.new-value')}
          placeholder={label} issue={issueOf(place)} disabled={false} onCommit={commit} />
      ) : (
        <Text as="span" title={label}>{label}</Text>
      )}
      <Text as="span" variant="caption" tone="faint" mono title={key}>{key}</Text>
    </Box>
  );
};

export { PackLabelCell };
