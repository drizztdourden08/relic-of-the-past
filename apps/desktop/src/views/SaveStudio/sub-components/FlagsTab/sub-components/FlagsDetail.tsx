/* @layer renderer-components @kind component */
import { useCallback } from 'react';
import { readField } from '@rotp/game-core';
import { Box, Button, EmptyState, Flex, Text } from '@drizztdourden08/tessera/primitives';
import { BitGrid } from '@drizztdourden08/tessera/composites';
import { useT } from '@drizztdourden08/brock-react';
import { hexOffset } from '../../../behavior/hex-offset';
import { bitName } from '../behavior/bit-name';
import { bitOwners } from '../behavior/bit-owners';
import { hexText } from '../behavior/hex-text';
import { RESET_KEY, VALUE_KEY } from '../FlagsTab.constants';
import type { FlagsDetailProps } from '../FlagsTab.type';

/** The picked line taken apart: its id and place, its value, the two bulk actions and one named cell per bit. */
const FlagsDetail = ({ row, block, base, readOnly, onToggle, onFill, onReset }: FlagsDetailProps) => {
  const t = useT();
  const labelOf = useCallback((mask: number) => (row === null ? '' : bitName(row, mask)), [row]);
  const owned = useCallback((mask: number) => row !== null && bitOwners(row).has(mask), [row]);
  const flip = useCallback((mask: number) => { if (row !== null) onToggle(row, mask); }, [row, onToggle]);

  if (row === null) return <Box className="save-studio__flags-detail"><EmptyState title={t('save-studio-flags:detail.none')} /></Box>;
  const { field, bits, source, id, name, place } = row;
  const value = readField(block, field);

  return (
    <Box className="save-studio__flags-detail">
      <Flex gap="sm" align="center" wrap>
        <Box className="save-studio__flags-title">
          <Text mono>{id}</Text>
          <Text>{[name, place].filter((part) => part !== '').join(', ')}</Text>
          <Text variant="caption" mono tone="faint">{t(VALUE_KEY[source], { value: hexText(value, bits), offset: hexOffset(field.offset) })}</Text>
        </Box>
        <Button variant="secondary" size="sm" disabled={readOnly} onClick={() => onFill(row)}>{t('save-studio-flags:detail.set-all')}</Button>
        <Button variant="danger" size="sm" disabled={readOnly || value === 0} onClick={() => onReset(row)}>{t(RESET_KEY[source])}</Button>
      </Flex>
      <BitGrid
        label={t('save-studio-flags:detail.bits')}
        bits={bits}
        value={value}
        base={readField(base, field)}
        readOnly={readOnly}
        labelOf={labelOf}
        owned={owned}
        onToggle={flip}
      />
      <Text variant="caption" tone="faint">{t('save-studio-flags:detail.note')}</Text>
    </Box>
  );
};

export { FlagsDetail };
