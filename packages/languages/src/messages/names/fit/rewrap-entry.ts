/* @layer shared-game @kind logic */
import { joinLines, lineMetrics, splitLines } from '../../lines';
import type { DialogueLineView, LineAdvance } from '../../lines';
import { ROWS_PER_BOX } from '../../layout/types';
import { breakLine } from '../../structure/break-line';
import type { Token } from '../../types';
import type { WrapContext } from './fit.type';

const MAX_PASSES = 64;
const SPACE: Token = { t: 'text', v: ' ' };

const advanceBelow = (row: number): LineAdvance => (
  row >= ROWS_PER_BOX ? { kind: 'scroll' } : { kind: 'row', row: (row + 1) as 2 | 3 }
);

const overflows = (line: DialogueLineView, ctx: WrapContext): boolean =>
  lineMetrics(line.tokens, ctx.metrics, ctx.glossary).overflow;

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

const rewrapEntry = (tokens: Token[], ctx: WrapContext, only?: ReadonlySet<number>): Token[] | null => {
  const lines = splitLines(tokens, ctx.metrics, ctx.glossary).map((line) => ({ ...line, tokens: [...line.tokens] }));
  const open = new Set(lines.filter((line) => only?.has(line.index) ?? true));
  let passes = 0;

  for (let at = 0; at < lines.length; at += 1) {
    const line = lines[at];
    if (!line || !open.has(line) || !overflows(line, ctx)) continue;
    passes += 1;
    if (passes > MAX_PASSES) return null;

    const split = breakLine(line.tokens, ctx);
    if (!split) return null;
    line.tokens = split.head;
    pushDown(lines, at, split.tail);
    const below = lines[at + 1];
    if (below) open.add(below);
  }

  return joinLines(lines);
};

export { rewrapEntry };
