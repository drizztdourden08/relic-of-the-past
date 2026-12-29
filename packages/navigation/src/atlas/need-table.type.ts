/* @layer bridge-wasm @kind types */
interface NeedTable {
  numberOf: (names: readonly string[]) => number;
  names: readonly string[];
}

export type { NeedTable };
