/* @layer bridge-wasm @kind type */
type CoreExports = Record<string, (...args: number[]) => number>;

type SecondCore = {
  call: (name: string, ...args: number[]) => number;
  bytes: () => Uint8Array;
  copyFrom: (memory: Uint8Array, end: number, spare: number) => number;
};

export type { CoreExports, SecondCore };
