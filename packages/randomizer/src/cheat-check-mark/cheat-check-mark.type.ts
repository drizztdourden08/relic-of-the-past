/* @layer bridge-wasm @kind types */
type WritablePlan = { write: () => void };

type MarkRefusal = 'no-detection' | 'room-flag' | 'counter' | 'no-key' | 'no-mask' | 'flag-mismatch';

type MarkPlan = WritablePlan | { refusal: MarkRefusal };

type RoomSlot = { roomId: number; chestIndex: number };

export type { MarkPlan, MarkRefusal, RoomSlot, WritablePlan };
