/* @layer shared-hud @kind constants */
import { msg } from '@drizztdourden08/brock-core/i18n';

const LIMIT_ISSUES = {
  tooDeep: (max: number) => msg('hud:issue.too-deep', { max }),
  tooManyEntries: (count: number, max: number) => msg('hud:issue.too-many-entries', { count, max }),
  textTooLong: (count: number, max: number) => msg('hud:issue.text-too-long', { count, max }),
  tooManyValues: (max: number) => msg('hud:issue.too-many-values', { max }),
  tooManyNodes: (count: number, max: number) => msg('hud:issue.too-many-nodes', { count, max }),
  tooManyColours: (count: number, max: number) => msg('hud:issue.too-many-colours', { count, max }),
  creditTooLong: (max: number) => msg('hud:issue.credit-too-long', { max }),
  pagesTooDeep: (max: number) => msg('hud:issue.pages-too-deep', { max }),
  tooManyPages: (max: number) => msg('hud:issue.too-many-pages', { max }),
  partsTooBig: (max: number) => msg('hud:issue.parts-too-big', { max }),
  partsTooDeep: (max: number) => msg('hud:issue.parts-too-deep', { max }),
  tooManyPartUses: (max: number) => msg('hud:issue.too-many-part-uses', { max }),
  partsLoop: (names: readonly string[]) => msg('hud:issue.parts-loop', { names: names.join(' > ') }),
  exprEmpty: (expr: string) => msg('hud:issue.expr-empty', { expr }),
  exprTooLong: (count: number, max: number, expr: string) => msg('hud:issue.expr-too-long', { count, max, expr }),
  exprRandom: (expr: string) => msg('hud:issue.expr-random', { expr }),
  exprParser: (raw: string, expr: string) => msg('hud:issue.expr-parser', { raw, expr }),
  exprParserAt: (raw: string, column: number, expr: string) => (
    msg('hud:issue.expr-parser-at', { raw, column: String(column), expr })
  ),
};

export { LIMIT_ISSUES };
