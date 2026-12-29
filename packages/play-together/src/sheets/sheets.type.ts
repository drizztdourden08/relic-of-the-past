/* @layer shared-together @kind types */
interface SheetBook {
  find: (hash: string) => Uint8Array<ArrayBuffer> | null;
  /** True when the sheet is missing and the last question for it is long gone. Counts as asked. */
  shouldAsk: (hash: string, now: number) => boolean;
  /** Keeps a sheet that arrived, when somebody was asked for it. */
  keep: (sheet: Uint8Array<ArrayBuffer>) => void;
}

export type { SheetBook };
