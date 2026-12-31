/* @layer renderer-stores @kind logic */
import { create } from 'zustand';
import type { RoomReasonState } from './room-reason-store.type';

const useRoomReasonStore = create<RoomReasonState>((set, get) => ({
  reasons: {},
  setReason: (profileId, reason) => {
    const { [profileId]: before, ...others } = get().reasons;
    if ((before ?? null) === reason) return;
    set({ reasons: reason === null ? others : { ...others, [profileId]: reason } });
  },
}));

export { useRoomReasonStore };
