/* @layer shared-storage @kind logic */
const SEED_A = 0xdeadbeef;
const SEED_B = 0x41c6ce57;
const MIX_A = 2654435761;
const MIX_B = 1597334677;
const FOLD_A = 2246822507;
const FOLD_B = 3266489909;
const HIGH_BITS = 2097151;
const HIGH_SCALE = 4294967296;
const BASE = 36;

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
