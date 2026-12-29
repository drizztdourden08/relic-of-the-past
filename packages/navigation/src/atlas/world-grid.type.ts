/* @layer bridge-wasm @kind types */
interface WorldGrid {
  light: Int32Array;
  dark: Int32Array;
  at: (isDark: boolean, row: number, column: number) => number;
}

export type { WorldGrid };
