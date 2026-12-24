/* @layer shared-game @kind logic */
import type { DialogueLineView, LineAdvance } from '../../lines';
import { ROWS_PER_BOX } from '../../layout/types';
import type { Token } from '../../types';
import { SPACE } from './rewrap-entry.constants';

const advanceBelow = (row: number): LineAdvance => (
  row >= ROWS_PER_BOX ? { kind: 'scroll' } : { kind: 'row', row: (row + 1) as 2 | 3 }
);

const pushDown = (lines: DialogueLineView[], at: number, tail: Token[]): void => {
  const line = lines[at];
  const next = lines[at + 1];
  if (!line || tail.length === 0) return;

  if (next && !line.endsBox) {
    next.tokens = next.tokens.length === 0 ? tail : [...tail, SPACE, ...next.tokens];
    return;
  }
  const added: DialogueLineView = {
    ...line, advance: advanceBelow(line.row), row: Math.min(line.row + 1, ROWS_PER_BOX), tokens: tail,
  };
  line.endsBox = false;
  lines.splice(at + 1, 0, added);
};

export { pushDown };
