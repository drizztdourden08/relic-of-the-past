/* @layer renderer-components @kind logic */
import { valueOf } from './value-of';

const capacityOf = (block: Uint8Array, ladder: readonly number[], upgradesId: string): number => {
  const level = Math.min(valueOf(block, upgradesId), ladder.length - 1);
  return ladder[level] ?? 0;
};

export { capacityOf };
