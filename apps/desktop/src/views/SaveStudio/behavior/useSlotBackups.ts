/* @layer renderer-components @kind hook */
import { useEffect, useState } from 'react';
import { listSramBackups } from '@app/storage/sram-backups';
import type { SramCopy } from '@app/storage/sram-backups';
import { NO_BACKUPS } from '../SaveStudio.constants';

const useSlotBackups = (profileId: string | null, version: number) => {
  const [backups, setBackups] = useState<readonly SramCopy[]>(NO_BACKUPS);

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
