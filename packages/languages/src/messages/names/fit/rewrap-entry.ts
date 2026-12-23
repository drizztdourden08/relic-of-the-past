/* @layer shared-game @kind logic */
import { joinLines, lineMetrics, splitLines } from '../../lines';
import type { DialogueLineView } from '../../lines';
import { breakLine } from '../../structure/break-line';
import type { Token } from '../../types';
import type { WrapContext } from './fit.type';
import { pushDown } from './push-down';
import { MAX_PASSES } from './rewrap-entry.constants';
import { trimRowStart } from './trim-row-start';

const overflows = (line: DialogueLineView, ctx: WrapContext): boolean =>
  lineMetrics(line.tokens, ctx.metrics, ctx.glossary).overflow;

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
    pushDown(lines, at, trimRowStart(split.tail));
    const below = lines[at + 1];
    if (below) open.add(below);
  }

  return joinLines(lines);
};

export { rewrapEntry };
