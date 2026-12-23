/* @layer shared-storage @kind types */
interface OpenArchive {
  names: readonly string[];
  read: (name: string) => Promise<Uint8Array | null>;
}

export type { OpenArchive };
