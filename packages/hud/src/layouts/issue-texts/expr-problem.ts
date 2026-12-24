/* @layer shared-hud @kind logic */
import { MAX_EXPR_LENGTH } from '../../data/compile-expr';
import { ISSUE } from './issue.constants';
import type { CompileError } from '../../data/compile-expr';
import type { Message } from '@drizztdourden08/brock-core/i18n';

const exprProblem = (expr: string, { cause, message, column }: CompileError): Message => {
  if (cause === 'empty') return ISSUE.exprEmpty(expr);
  if (cause === 'too-long') return ISSUE.exprTooLong(expr.length, MAX_EXPR_LENGTH, expr);
  if (cause === 'random') return ISSUE.exprRandom(expr);
  return column === undefined ? ISSUE.exprParser(message, expr) : ISSUE.exprParserAt(message, column, expr);
};

export { exprProblem };
