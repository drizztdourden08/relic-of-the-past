/* @layer shared-storage @kind logic */
import {
  BASE, FOLD_A, FOLD_B, HIGH_BITS, HIGH_SCALE, MIX_A, MIX_B, SEED_A, SEED_B,
} from './hash-text.constants';

const hashText = (text: string): string => {
  let a = SEED_A;
  let b = SEED_B;
  for (let at = 0; at < text.length; at += 1) {
    const code = text.charCodeAt(at);
    a = Math.imul(a ^ code, MIX_A);
    b = Math.imul(b ^ code, MIX_B);
  }
  a = Math.imul(a ^ (a >>> 16), FOLD_A) ^ Math.imul(b ^ (b >>> 13), FOLD_B);
  b = Math.imul(b ^ (b >>> 16), FOLD_A) ^ Math.imul(a ^ (a >>> 13), FOLD_B);
  return ((HIGH_SCALE * (HIGH_BITS & b)) + (a >>> 0)).toString(BASE);
};

export { hashText };
