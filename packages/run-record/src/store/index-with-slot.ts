/* @layer shared-run @kind logic */
import type { RunSlot } from '../record/run-record.type';
import type { RunIndex, SlotRun } from './run-index.type';

const indexWithSlot = (index: RunIndex, slot: RunSlot, entry: SlotRun): RunIndex => ({
  ...index,
  slots: { ...index.slots, [slot]: entry },
});

export { indexWithSlot };
