/* @layer renderer-components @kind component */
import { Box, Text } from '@drizztdourden08/tessera/primitives';
import type { NameCellProps } from '../NamesList.type';

const NameValueCell = (props: Pick<NameCellProps, 'row' | 'words'>) => {
  const { row, words } = props;
  const second = row.note ?? (row.was === null ? null : words.was(row.was));

  return (
    <Box className="names-list__stack">
      <Text as="span" title={row.value}>{row.value}</Text>
      {second === null ? null : (
        <Text as="span" variant="caption" tone="faint" title={second}>{second}</Text>
      )}
    </Box>
  );
};

export { NameValueCell };
