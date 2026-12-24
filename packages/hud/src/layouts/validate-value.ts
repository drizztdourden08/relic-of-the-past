/* @layer shared-hud @kind logic */
import { compileExpr } from '../data/compile-expr';
import { isHudScopeExtra, isHudVariableName, suggestVariableName } from '../data/variables';
import { exprProblem, ISSUE } from './issue-texts';
import { checkKeys, isRecord } from './validate-box';
import { EXPR_SHAPE } from './validate-value.constants';
import type { Issues } from './validate-box';
import type { Value } from '../types/hud-value';
import type { ValueContext } from './validate-value.type';

const finiteNumber = (value: number, path: string, issues: Issues): number | undefined => {
  if (Number.isFinite(value)) return value;
  issues.push({ path, message: ISSUE.numberOr(EXPR_SHAPE, value) });
  return undefined;
};

const unknownNamesIn = (names: readonly string[], context: ValueContext): string[] => {
  const insideRepeat = context.insideRepeat ?? false;
  return names.filter((name) => (
    !isHudVariableName(name) && !(insideRepeat && isHudScopeExtra(name)) && !(context.extraNames?.includes(name))
  ));
};

const expressionValue = (expr: string, path: string, issues: Issues, context: ValueContext): Value | undefined => {
  const compiled = compileExpr(expr);
  if (!compiled.ok) {
    issues.push({ path: `${path}.expr`, message: exprProblem(expr, compiled) });
    return undefined;
  }

  const insideRepeat = context.insideRepeat ?? false;
  const unknownNames = unknownNamesIn(compiled.expr.variables, context);
  unknownNames.forEach((name) => {
    const suggestion = suggestVariableName(name, insideRepeat, context.extraNames);
    const message = suggestion ? ISSUE.noVariableHint(name, suggestion) : ISSUE.noVariable(name);
    issues.push({ path: `${path}.expr`, message });
  });
  if (unknownNames.length) return undefined;

  return { from: 'data', expr };
};

const validateValue = (
  value: unknown, path: string, issues: Issues, context: ValueContext = {},
): Value | undefined => {
  if (value === undefined) return undefined;
  if (typeof value === 'number') return finiteNumber(value, path, issues);

  if (!isRecord(value)) {
    issues.push({ path, message: ISSUE.numberOr(EXPR_SHAPE, value) });
    return undefined;
  }
  checkKeys(value, ['from', 'expr'], path, issues);
  if (value.from !== 'data') {
    issues.push({ path: `${path}.from`, message: ISSUE.shapeGot("'data'", value.from) });
    return undefined;
  }
  if (typeof value.expr !== 'string') {
    issues.push({ path: `${path}.expr`, message: ISSUE.string(value.expr) });
    return undefined;
  }
  return expressionValue(value.expr, path, issues, context);
};

export { validateValue };
