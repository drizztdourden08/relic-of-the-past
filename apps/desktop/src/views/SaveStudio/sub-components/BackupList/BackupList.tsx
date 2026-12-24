/* @layer renderer-components @kind component */
import { EmptyState, Stack, Text } from '@drizztdourden08/tessera/primitives';
import { useT } from '@drizztdourden08/brock-react';
import { SRAM_BACKUP_KEEP, SRAM_LOAD_BACKUP_KEEP } from '@app/storage/sram-backups';
import type { BackupListProps } from './BackupList.type';
import { BackupRow } from './sub-components/BackupRow';

const BackupList = ({ backups, locked, busy, onRestore }: BackupListProps) => {
  const t = useT();

  return (
    <Stack gap="md">
      <Text variant="caption" tone="muted">{t('save-studio:backups.kept', { count: SRAM_BACKUP_KEEP, loads: SRAM_LOAD_BACKUP_KEEP })}</Text>
      {backups.length === 0 && <EmptyState size="sm" message={t('save-studio:backups.empty')} />}
      {backups.map((backup) => <BackupRow key={backup.id} backup={backup} disabled={locked || busy} onRestore={onRestore} />)}
    </Stack>
  );
};

export { BackupList };
