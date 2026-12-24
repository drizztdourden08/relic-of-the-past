/* @layer bridge-wasm @kind types */
type WritablePlan = { write: () => void };

type MarkPlan = WritablePlan | { refusal: string };

type RoomSlot = { roomId: number; chestIndex: number };

export type { MarkPlan, RoomSlot, WritablePlan };
