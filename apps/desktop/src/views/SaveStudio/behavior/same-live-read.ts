/* @layer renderer-components @kind logic */
import type { LiveRead } from './live-apply.type';

const sameBlock = (a: Uint8Array | null, b: Uint8Array | null): boolean => {
  if (a === null || b === null) return a === b;
  return a.length === b.length && a.every((byte, index) => byte === b[index]);
};

const sameLiveRead = (a: LiveRead, b: LiveRead): boolean => a.offer === b.offer && a.key === b.key && sameBlock(a.block, b.block);

export { sameLiveRead };
