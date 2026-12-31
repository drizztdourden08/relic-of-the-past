/* @layer renderer-stores @kind types */
interface SecondCartridgeStore {
  isImported: boolean;
  setImported: (isImported: boolean) => void;
}

export type { SecondCartridgeStore };
