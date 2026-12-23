/* @layer shared-storage @kind types */
interface ArchiveEntry {
  name: string;
  bytes: Uint8Array;
}

interface WalkZipOptions {
  accept?: (name: string) => boolean;
  onEntry: (entry: ArchiveEntry, position: number, total: number) => void | Promise<void>;
}

export type { ArchiveEntry, WalkZipOptions };
