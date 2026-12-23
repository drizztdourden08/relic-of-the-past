/* @layer renderer-components @kind hook */
import { useCallback } from 'react';
import { confirmSave, useT, useUnsavedChanges } from '@drizztdourden08/brock-react';
import type { LeaveGuardParams, SlotRef } from '../SaveStudio.type';

const sameSlot = (a: SlotRef | null, b: SlotRef): boolean => a !== null && a.profileId === b.profileId && a.slot === b.slot;

/**
 * Asks before pending changes are left behind. Leaving the screen or quitting goes through the shell's own
 * question; picking another file asks to save, discard or stay.
 */
const useLeaveGuard = ({ selected, dirty, save, onSelect }: LeaveGuardParams) => {
  const t = useT();
  useUnsavedChanges(dirty);

  const select = useCallback(async (target: SlotRef): Promise<boolean> => {
    if (dirty && !sameSlot(selected, target)) {
      const answer = await confirmSave({ title: t('save-studio-changes:leave.title'), message: t('save-studio-changes:leave.message') });
      if (answer === 'cancel') return false;
      if (answer === 'save' && !(await save())) return false;
    }
    onSelect(target);
    return true;
  }, [dirty, selected, save, onSelect, t]);

  return { select };
};

export { useLeaveGuard };
