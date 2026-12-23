/* @layer renderer-components @kind types */
import type { SramBackup } from '@app/storage/sram-backups';

interface BackupListProps {
  backups: readonly SramBackup[];
  locked: boolean;
  busy: boolean;
  onRestore: (backup: SramBackup) => void;
}

export type { BackupListProps };
