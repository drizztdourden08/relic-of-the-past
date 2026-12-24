/* @layer renderer-components @kind component */
import { Button, Flex, Stack, Text } from '@drizztdourden08/tessera/primitives';
import { DateText } from '@drizztdourden08/tessera/composites';
import { useT, useText } from '@drizztdourden08/brock-react';
import { BACKUP_REASONS } from '../../../SaveStudio.constants';
import type { BackupRowProps } from '../BackupList.type';

const BackupRow = ({ backup, disabled, onRestore }: BackupRowProps) => {
  const t = useT();
  const text = useText();
  const reason = text(BACKUP_REASONS[backup.reason]);

  return (
    <Stack gap="2xs">
      <Text><DateText value={backup.savedAt} format="datetime" /></Text>
      <Text variant="caption" tone="muted">
        {backup.slot === null ? reason : t('save-studio:backups.why', { reason, file: backup.slot + 1 })}
      </Text>
      <Flex>
        <Button variant="secondary" size="xs" disabled={disabled} onClick={() => onRestore(backup)}>
          {t('save-studio:backups.restore')}
        </Button>
      </Flex>
    </Stack>
  );
};

export { BackupRow };
