/* @layer packages @kind logic */
import { LEB_BITS, LEB_MORE, LEB_VALUE } from './wasm.constants';

const lebOf = (value: number): number[] => {
  const bytes: number[] = [];
  let rest = value;
  do {
    const part = rest & LEB_VALUE;
    rest >>>= LEB_BITS;
    bytes.push(rest === 0 ? part : part | LEB_MORE);
  } while (rest !== 0);
  return bytes;
};

export { lebOf };
