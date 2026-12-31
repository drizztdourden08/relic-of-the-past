/* @layer bridge-wasm @kind logic */
import type { Spread, SpreadRules } from './ground-kinds.type';

const createSpread = ({ draft: { kinds, width }, joins, isWide }: SpreadRules): Spread => {
  const reached = new Uint8Array(kinds.length), queue = new Int32Array(kinds.length);
  let head = 0, tail = 0;
  const add = (at: number): void => {
    if (at < 0 || at >= kinds.length || reached[at] || !joins[kinds[at] ?? 0]) return;
    reached[at] = 1;
    queue[tail] = at;
    tail += 1;
  };
  const addRow = (at: number, hasLeft: boolean, hasRight: boolean): void => {
    add(at);
    if (hasLeft) add(at - 1);
    if (hasRight) add(at + 1);
  };
  const visit = (at: number): void => {
    const col = at % width, hasLeft = col > 0, hasRight = col < width - 1;
    addRow(at, hasLeft, hasRight);
    addRow(at - width, isWide && hasLeft, isWide && hasRight);
    addRow(at + width, isWide && hasLeft, isWide && hasRight);
  };
  const goOn = (budget: number): boolean => {
    for (const end = Math.min(kinds.length, head + budget); head < end && head < tail; head += 1) visit(queue[head] ?? 0);
    return head >= tail;
  };
  return {
    reached, add, goOn,
    pieceFrom: (start) => {
      const first = tail;
      add(start);
      goOn(kinds.length);
      return queue.subarray(first, tail);
    },
  };
};

export { createSpread };
