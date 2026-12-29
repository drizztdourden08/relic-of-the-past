/* @layer shared-together @kind types */
interface SheetBook {
  find: (hash: string) => Uint8Array<ArrayBuffer> | null;
  shouldAsk: (hash: string, now: number) => boolean;
  keep: (sheet: Uint8Array<ArrayBuffer>) => void;
}

export type { SheetBook };
