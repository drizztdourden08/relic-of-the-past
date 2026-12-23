/* @layer renderer-components @kind hook */
import { useEffect, useState } from 'react';
import { listSramBackups } from '@app/storage/sram-backups';
import type { SramBackup } from '@app/storage/sram-backups';

const NO_BACKUPS: readonly SramBackup[] = [];

const useSlotBackups = (profileId: string | null, version: number) => {
  const [backups, setBackups] = useState<readonly SramBackup[]>(NO_BACKUPS);

  useEffect(() => {
    if (profileId === null) {
      setBackups(NO_BACKUPS);
      return;
    }
    let cancelled = false;
    listSramBackups(profileId)
      .then((list) => { if (!cancelled) setBackups(list); })
      .catch(() => { if (!cancelled) setBackups(NO_BACKUPS); });
    return () => { cancelled = true; };
  }, [profileId, version]);

  return { backups };
};

export { useSlotBackups };
