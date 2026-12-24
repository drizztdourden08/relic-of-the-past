/* @layer renderer-components @kind component */
import { Button, Flex } from '@drizztdourden08/tessera/primitives';
import { ListItemRow } from '@drizztdourden08/tessera/composites';
import { useT } from '@drizztdourden08/brock-react';
import { warningText } from '../../../behavior/warning-text';
import type { WarningRowProps } from '../ChangesPanel.type';

const WarningRow = ({ warning, readOnly, onClear, onGoTo }: WarningRowProps) => {
  const t = useT();
  const { fieldId, clear } = warning;

  return (
    <ListItemRow
      name={warningText(warning)}
      actionVisibility="always"
      action={(
        <Flex gap="xs">
          {clear !== undefined && (
            <Button variant="secondary" size="xs" disabled={readOnly} onClick={() => onClear(clear)}>
              {t('save-studio-changes:warnings.clear')}
            </Button>
          )}
          {fieldId !== null && (
            <Button variant="ghost" size="xs" onClick={() => onGoTo(fieldId)}>
              {t('save-studio-changes:warnings.go-to')}
            </Button>
          )}
        </Flex>
      )}
    />
  );
};

export { WarningRow };
