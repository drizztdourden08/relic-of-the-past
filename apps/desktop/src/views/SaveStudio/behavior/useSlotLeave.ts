/* @layer renderer-components @kind hook */
import { useCallback } from 'react';
import { useUnsavedGuard } from '@drizztdourden08/tessera/primitives';
import { useUnsavedChanges } from '@drizztdourden08/brock-react';
import type { SlotLeaveParams, SlotMove, SlotRef } from '../SaveStudio.type';

const sameSlot = (a: SlotRef | null, b: SlotRef): boolean => a !== null && a.profileId === b.profileId && a.slot === b.slot;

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
