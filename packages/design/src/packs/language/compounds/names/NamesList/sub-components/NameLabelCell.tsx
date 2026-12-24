/* @layer renderer-components @kind component */
import { useCallback } from 'react';
import { Box, Button, Text } from '@drizztdourden08/tessera/primitives';
import type { NameLabelCellProps } from '../NamesList.type';

const NameLabelCell = (props: NameLabelCellProps) => {
  const { row, selected, onSelect } = props;
  const handleSelect = useCallback(() => onSelect?.(row.key), [onSelect, row.key]);

  return (
    <Box className="names-list__stack">
      {onSelect ? (
        <Button variant="quiet" size="xs" aria-pressed={selected} title={row.label} onClick={handleSelect}>{row.label}</Button>
      ) : (
        <Text as="span">{row.label}</Text>
      )}
      <Text as="span" variant="caption" tone="faint" mono>{row.key}</Text>
    </Box>
  );
};

export { NameLabelCell };
