/* @layer renderer-stores @kind types */
interface RoomReasonState {
  reasons: Readonly<Record<string, string>>;
  setReason: (profileId: string, reason: string | null) => void;
}

export type { RoomReasonState };
