/* @layer shared-run @kind types */
interface ProofCore {
  HEAPU8: Uint8Array;
  FS: { readFile: (path: string) => Uint8Array; writeFile: (path: string, data: Uint8Array | string) => void; mkdir: (path: string) => void };
  ccall: (name: string, returns: string | null, types: string[], args: unknown[]) => unknown;
}

export type { ProofCore };
