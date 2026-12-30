/* @layer shared-run @kind logic */
import type { BlobStore } from './blob-store.type';
import { hashOfBytes } from './hash-of-bytes';

const sameBytes = (a: Uint8Array, b: Uint8Array): boolean => a.length === b.length && a.every((value, at) => value === b[at]);

const createBlobStore = (blobs: Uint8Array[]): BlobStore => {
  const known = new Map<number, number[]>();
  const keep = (bytes: Uint8Array, hash: number): number => {
    const id = blobs.push(bytes) - 1;
    known.set(hash, [...(known.get(hash) ?? []), id]);
    return id;
  };
  blobs.forEach((bytes, id) => { const hash = hashOfBytes(bytes); known.set(hash, [...(known.get(hash) ?? []), id]); });
  return {
    blobs,
    idOf: (bytes) => {
      const hash = hashOfBytes(bytes);
      return known.get(hash)?.find((id) => sameBytes(blobs[id] ?? new Uint8Array(), bytes)) ?? keep(bytes, hash);
    },
  };
};

export { createBlobStore };
