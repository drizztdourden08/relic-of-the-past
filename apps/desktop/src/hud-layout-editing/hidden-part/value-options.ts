/* @layer renderer-components @kind logic */
import { compileExpr } from '@rotp/hud';
import { NUMBER_IN_EXPR } from './hidden-part.constants';
import type { ValueOption, ValueSearch } from './hidden-part.type';

const namesRead = (expr: string): readonly string[] => {
  const compiled = compileExpr(expr);
  return compiled.ok ? compiled.expr.variables : [];
};

const around = (value: number): readonly number[] => [value - 1, value, value + 1];

const valueOptions = ({ tests, scope, settable }: ValueSearch): readonly ValueOption[] => {
  const names = [...new Set(tests.flatMap(({ expr }) => namesRead(expr)))];
  const written = tests.flatMap(({ expr }) => (expr.match(NUMBER_IN_EXPR) ?? []).map(Number));
  const compared = [0, 1, ...[...written, ...names.map((name) => scope[name] ?? 0)].flatMap(around)];

  return names.filter((name) => name in settable).map((name) => {
    const now = scope[name] ?? 0;
    const values = [...new Set(compared)].filter((value) => value >= 0 && value !== now);
    return { name, values: values.sort((one, other) => Math.abs(one - now) - Math.abs(other - now)) };
  });
};

export { valueOptions };
