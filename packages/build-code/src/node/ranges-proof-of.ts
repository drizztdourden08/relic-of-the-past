/* @layer packages @kind logic */
import { createHash } from 'node:crypto';
import { SIGNATURE_CONTEXT } from '@drizztdourden08/archipelia-lobby-protocol';
import type { RangesQuestion, ReadRange } from './node.type';

const rangesProofOf = async ({ id, nonce, ranges }: RangesQuestion, readRange: ReadRange): Promise<string> => {
  const hash = createHash('sha256').update(`${SIGNATURE_CONTEXT}\nbuild.answer\n${nonce}\n${id}\n`);
  for (const range of ranges) {
    const { file, offset, length } = range;
    const bytes = await readRange(range);
    if (bytes.length !== length) throw new Error(`Short read in ${file} at ${offset}.`);
    hash.update(`${file}\n${offset}\n${length}\n`).update(bytes);
  }
  return hash.digest('hex');
};

export { rangesProofOf };
