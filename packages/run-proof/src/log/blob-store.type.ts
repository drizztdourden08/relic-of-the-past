/* @layer shared-run @kind types */
interface BlobStore {
  blobs: Uint8Array[];
  idOf: (bytes: Uint8Array) => number;
}

export type { BlobStore };
