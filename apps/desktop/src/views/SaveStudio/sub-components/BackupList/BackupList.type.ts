/* @layer renderer-components @kind types */
import type { SramCopy } from '@app/storage/sram-backups';

interface BackupListProps {
  backups: readonly SramCopy[];
  locked: boolean;
  busy: boolean;
  onRestore: (backup: SramCopy) => void;
}

interface BackupRowProps {
  backup: SramCopy;
  disabled: boolean;
  onRestore: (backup: SramCopy) => void;
}

export type { BackupListProps, BackupRowProps };
