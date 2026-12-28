/* @layer shared-run @kind logic */
import { rotr } from './rotr';
import { BLOCK_WORDS, SCHEDULE_WORDS } from './sha256.constants';

const sha256Schedule = (view: DataView, offset: number): number[] => {
  const words: number[] = [];
  for (let i = 0; i < BLOCK_WORDS; i += 1) words.push(view.getUint32(offset + i * 4));
  for (let i = BLOCK_WORDS; i < SCHEDULE_WORDS; i += 1) {
    const a = words[i - 15] ?? 0;
    const b = words[i - 2] ?? 0;
    const s0 = rotr(a, 7) ^ rotr(a, 18) ^ (a >>> 3);
    const s1 = rotr(b, 17) ^ rotr(b, 19) ^ (b >>> 10);
    words.push(((words[i - 16] ?? 0) + s0 + (words[i - 7] ?? 0) + s1) >>> 0);
  }
  return words;
};

export { sha256Schedule };
