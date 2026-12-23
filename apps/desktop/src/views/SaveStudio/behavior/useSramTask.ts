/* @layer renderer-components @kind hook */
import { useCallback, useState } from 'react';
import { useT } from '@drizztdourden08/brock-react';
import type { SramCommitResult } from '@app/storage/sram-backups';
import type { SlotNotice, SramTaskParams } from '../SaveStudio.type';

const useSramTask = ({ isLocked, onChanged }: SramTaskParams) => {
  const t = useT();
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState<SlotNotice | null>(null);

  const fail = useCallback((message: string): boolean => {
    setNotice({ ok: false, message });
    return false;
  }, []);

  const run = useCallback(async (profileId: string, task: () => Promise<SramCommitResult>, done: string): Promise<boolean> => {
    if (isLocked(profileId)) return fail(t('save-studio:notice.locked'));
    setBusy(true);
    try {
      const result = await task();
      if (!result.ok) return fail(result.failure === 'mismatch' ? t('save-studio:notice.mismatch') : t('save-studio:notice.refused'));
      setNotice({ ok: true, message: done });
      return true;
    } catch (error) {
      return fail(t('save-studio:notice.failed', { reason: error instanceof Error ? error.message : String(error) }));
    } finally {
      setBusy(false);
      onChanged();
    }
  }, [isLocked, onChanged, fail, t]);

  return { busy, notice, setNotice, fail, run };
};

export { useSramTask };
