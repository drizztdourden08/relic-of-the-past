/* @layer renderer-components @kind component */
import { Button, EmptyState, Stack, Text } from '@drizztdourden08/tessera/primitives';
import { DateText, ListItemList, ListItemRow } from '@drizztdourden08/tessera/composites';
import { useT, useText } from '@drizztdourden08/brock-react';
import { SRAM_BACKUP_KEEP } from '@app/storage/sram-backups';
import type { SramBackup } from '@app/storage/sram-backups';
import { BACKUP_REASONS } from '../../SaveStudio.constants';
import { BACKUP_LIST_SHAPE } from './BackupList.constants';
import type { BackupListProps } from './BackupList.type';

const BackupList = ({ backups, locked, busy, onRestore }: BackupListProps) => {
  const t = useT();
  const text = useText();

  const reasonOf = (backup: SramBackup): string => {
    const reason = text(BACKUP_REASONS[backup.reason]);
    return backup.slot === null ? reason : t('save-studio:backups.why', { reason, file: backup.slot + 1 });
  };

  return (
    <Stack gap="sm">
      <Text variant="caption" tone="muted">{t('save-studio:backups.kept', { count: SRAM_BACKUP_KEEP })}</Text>
      {backups.length === 0 ? <EmptyState size="sm" message={t('save-studio:backups.empty')} /> : (
        <ListItemList label={t('save-studio:backups.title')} shape={BACKUP_LIST_SHAPE}>
          {backups.map((backup) => (
            <ListItemRow
              key={backup.id}
              name={<DateText value={backup.savedAt} format="datetime" />}
              meta={reasonOf(backup)}
              actionVisibility="always"
              action={(
                <Button variant="secondary" size="xs" disabled={locked || busy} onClick={() => onRestore(backup)}>
                  {t('save-studio:backups.restore')}
                </Button>
              )}
            />
          ))}
        </ListItemList>
      )}
    </Stack>
  );
};

export { BackupList };
