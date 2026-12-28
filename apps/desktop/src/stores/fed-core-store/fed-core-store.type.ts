/* @layer renderer-stores @kind types */
interface FedCore {
  extraArmorPct: number;
  menuState: number;
  wantedItem: number;
  ownedMax: readonly number[];
  prizeShuffle: boolean;
  playMinutes: number;
}

interface FedCoreStore {
  fed: FedCore | null;
  take: (patch: Partial<FedCore>) => void;
}

export type { FedCore, FedCoreStore };
