/* @layer renderer-lib @kind types */
type Parts<T> = Record<string, T>;

type Taken = { cells: Parts<Uint8Array>; palettes: Parts<string[]> };

export type { Parts, Taken };
