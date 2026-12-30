/* @layer shared-run @kind logic */
import type { PackedHead } from './packed-proof.type';
import type { ProofLog } from './proof-log.type';

const bytesOf = (words: Uint32Array): Uint8Array => new Uint8Array(words.buffer, words.byteOffset, words.byteLength);

const packProof = ({ parts, ...rest }: ProofLog): Uint8Array => {
  const head: PackedHead = {
    ...rest,
    parts: parts.map((part) => ({ ...part, runs: part.runs.length, checks: part.checks.length, blobs: part.blobs.map(({ length }) => length) })),
  };
  const text = new TextEncoder().encode(JSON.stringify(head));
  const size = new Uint8Array(Uint32Array.of(text.length).buffer);
  const pieces = [size, text, ...parts.flatMap(({ blobs, runs, checks }) => [...blobs, bytesOf(runs), bytesOf(checks)])];
  const packed = new Uint8Array(pieces.reduce((sum, { length }) => sum + length, 0));
  pieces.reduce((at, piece) => { packed.set(piece, at); return at + piece.length; }, 0);
  return packed;
};

export { packProof };
