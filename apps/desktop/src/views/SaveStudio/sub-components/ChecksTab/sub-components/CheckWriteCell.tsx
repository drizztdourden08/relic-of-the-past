/* @layer renderer-components @kind component */
import { Flex, Icon, IconButton, Text, Tooltip } from '@drizztdourden08/tessera/primitives';
import { useT } from '@drizztdourden08/brock-react';
import { getCheck } from '@rotp/game-data';
import { rawFieldOf } from '../../../behavior/raw-field-of';
import { refusalText } from '../../../behavior/refusal-text';
import { REFUSAL_NAME_KEYS } from '../ChecksTab.constants';
import type { CheckWriteCellProps } from '../ChecksTab.type';

const CheckWriteCell = ({ row, onGoTo }: CheckWriteCellProps) => {
  const t = useT();
  const { id, write } = row;
  if (write === 'writable') return <Text variant="caption" tone="muted">{t('save-studio-checks:write.writable')}</Text>;
  const fieldId = rawFieldOf(getCheck(id));

  return (
    <Flex gap="xs" align="center">
      <Tooltip focusable content={refusalText(write)}>
        <Text variant="caption" tone="warning">{t(REFUSAL_NAME_KEYS[write])}</Text>
      </Tooltip>
      {fieldId !== null && (
        <IconButton variant="ghost" size="xs" label={t('save-studio-checks:write.raw')} onClick={() => onGoTo(fieldId)}>
          <Icon name="code" />
        </IconButton>
      )}
    </Flex>
  );
};

export { CheckWriteCell };
