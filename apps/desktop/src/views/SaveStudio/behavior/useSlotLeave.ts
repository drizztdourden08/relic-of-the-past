/* @layer renderer-components @kind hook */
import { useCallback } from 'react';
import { useUnsavedGuard } from '@drizztdourden08/tessera/primitives';
import { useUnsavedChanges } from '@drizztdourden08/brock-react';
import type { SlotLeaveParams, SlotMove, SlotRef } from '../SaveStudio.type';

const sameSlot = (a: SlotRef | null, b: SlotRef): boolean => a !== null && a.profileId === b.profileId && a.slot === b.slot;

/**
 * Asks before pending changes are left behind. Leaving the screen or quitting goes through the shell's own
 * question; a move to another file waits in the guard until the answer is save, discard or stay.
 */
const useSlotLeave = ({ selected, dirty, save, onMove }: SlotLeaveParams) => {
  useUnsavedChanges(dirty);
  const guard = useUnsavedGuard<SlotMove>({ dirty, onSave: save, perform: onMove });
  const { request } = guard;

  const move = useCallback((next: SlotMove) => {
    if (sameSlot(selected, next.target)) onMove(next);
    else request(next);
  }, [selected, onMove, request]);

  return { guard, move };
};

export { useSlotLeave };
