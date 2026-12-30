/* @layer shared-run @kind logic */
import type { BlobStore } from '../log/blob-store.type';
import type { CallReader } from './create-call-reader.type';
import { callSlot } from './call-slot';
import { WHOLLY_FREE } from './setup.constants';
import type { FreeBits } from './race-setup-calls.type';

const createCallReader = (free: FreeBits, store: BlobStore): CallReader => {
  const bits = new Map(free);
  return {
    slotOf: callSlot,
    valueOf: (call, blobs) => {
      const mask = bits.get(callSlot(call)) ?? 0;
      if (mask === WHOLLY_FREE) return '';
      const { args, data, fixed } = call;
      const lent = new Map(data.map(([arg, id]) => [arg, store.idOf(blobs[id] ?? new Uint8Array())]));
      const plain = args.map((arg, at) => {
        if (lent.has(at)) return null;
        return at === args.length - 1 && typeof arg === 'number' ? arg & ~mask : arg;
      });
      return JSON.stringify([plain, [...lent], fixed.map(([, id]) => store.idOf(blobs[id] ?? new Uint8Array()))]);
    },
  };
};

export { createCallReader };
