/* @layer renderer-components @kind hook */
import { useCallback, useEffect, useRef, useState } from 'react';
import { useT } from '@drizztdourden08/brock-react';
import type { SramCommitResult } from '@app/storage/sram-backups';
import type { SlotNotice, SramTask, SramTaskParams } from '../SaveStudio.type';
import { SRAM_FAILURE_KEY } from './sram-failure.constants';

const useSramTask = ({ isLocked, onChanged }: SramTaskParams) => {
  const t = useT();
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState<SlotNotice | null>(null);
  const lock = useRef(isLocked);
  const writing = useRef(false);

  useEffect(() => { lock.current = isLocked; }, [isLocked]);

  const fail = useCallback((message: string): boolean => {
    setNotice({ ok: false, message });
    return false;
  }, []);

  const settle = useCallback((result: SramCommitResult, done: string): boolean => {
    if (!result.ok) return fail(t(SRAM_FAILURE_KEY[result.failure]));
    setNotice({ ok: true, message: done });
    return true;
  }, [fail, t]);

  const run = useCallback(async (profileId: string, task: SramTask, done: string): Promise<boolean> => {
    if (writing.current) return false;
    const lockedNow = (): boolean => lock.current(profileId);
    if (lockedNow()) return fail(t(SRAM_FAILURE_KEY.locked));
    writing.current = true;
    setBusy(true);
    try {
      return settle(await task(lockedNow), done);
    } catch (error) {
      return fail(t('save-studio:notice.failed', { reason: error instanceof Error ? error.message : String(error) }));
    } finally {
      writing.current = false;
      setBusy(false);
      onChanged();
    }
  }, [onChanged, fail, settle, t]);

  return { busy, notice, setNotice, fail, run };
};

export { useSramTask };
