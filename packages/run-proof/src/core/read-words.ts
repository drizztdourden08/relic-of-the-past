/* @layer shared-run @kind logic */
import type { ProofCore } from './proof-core.type';

const readWords = (core: ProofCore, at: number, words: number): Uint32Array =>
  new Uint32Array(core.HEAPU8.slice(at, at + words * 4).buffer);

export { readWords };
