/* @layer renderer-stores @kind logic */
import { create } from 'zustand';
import { NOTHING_FED } from './fed-core-store.constants';
import type { FedCoreStore } from './fed-core-store.type';

const useFedCoreStore = create<FedCoreStore>()((set) => ({
  fed: null,
  take: (patch) => set(({ fed }) => ({ fed: { ...(fed ?? NOTHING_FED), ...patch } })),
}));

export { useFedCoreStore };
