/* @layer renderer-components @kind component */
import { Button, Flex, Text } from '@drizztdourden08/tessera/primitives';
import { useT } from '@drizztdourden08/brock-react';
import { getCheck } from '@rotp/game-data';
import { rawFieldOf } from '../../../behavior/raw-field-of';
import { refusalText } from '../../../behavior/refusal-text';
import type { CheckWriteCellProps } from '../ChecksTab.type';

/** Why a check is refused, with a jump to the byte its record reads when the file has one. */
const CheckWriteCell = ({ row, onGoTo }: CheckWriteCellProps) => {
  const t = useT();
  const { id, write } = row;
  if (write === 'writable') return <Text variant="caption" tone="muted">{t('save-studio-checks:write.writable')}</Text>;
  const fieldId = rawFieldOf(getCheck(id));

  return (
    <Flex gap="xs" align="center">
      <Text variant="caption" tone="warning">{refusalText(write)}</Text>
      {fieldId !== null && (
        <Button variant="ghost" size="xs" onClick={() => onGoTo(fieldId)}>{t('save-studio-checks:write.raw')}</Button>
      )}
    </Flex>
  );
};

export { CheckWriteCell };
