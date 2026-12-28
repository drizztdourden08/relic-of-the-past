/* @layer bridge-wasm @kind logic */
import { indexWithSlot } from '@rotp/run-record';
import type { RunSlot, SlotRun } from '@rotp/run-record';
import { useRunStore } from '../../stores/run-store';

const setSlotEntry = (slot: RunSlot, entry: SlotRun): void => {
  useRunStore.setState({ index: indexWithSlot(useRunStore.getState().index, slot, entry) });
};

export { setSlotEntry };
