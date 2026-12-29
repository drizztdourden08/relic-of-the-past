/* @layer shared-run @kind logic */
import type { PackedHead } from './packed-proof.type';
import type { ProofLog } from './proof-log.type';

const unpackProof = (packed: Uint8Array): ProofLog | null => {
  let at = 0;
  const take = (length: number): Uint8Array => {
    at += length;
    return packed.slice(at - length, at);
  };
  const words = (count: number): Uint32Array => new Uint32Array(take(count * 4).buffer);
  const [size = 0] = words(1);
  try {
    const { v, parts, ...rest } = JSON.parse(new TextDecoder().decode(take(size))) as PackedHead;
    if (v !== 1) return null;
    return { ...rest, v: 1, parts: parts.map((part) => ({ ...part, blobs: part.blobs.map(take), runs: words(part.runs), checks: words(part.checks) })) };
  } catch {
    return null;
  }
};

export { unpackProof };
