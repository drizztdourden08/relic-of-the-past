/* @layer renderer-components @kind logic */
import { hudControlScope, resolveValue } from '@rotp/hud';
import type { RepeatSource } from '../tree-context/enclosing-repeat-of.type';
import type { Scope } from './formula-scope.type';

const instanceScopes = (repeat: RepeatSource | null, scope: Scope): readonly Scope[] => {
  if (repeat?.count === undefined) return [];
  const count = Math.max(0, Math.floor(resolveValue(repeat.count, scope)));
  const itemExpr = repeat.item ?? 'index';
  return Array.from({ length: count }, (_unused, index) => {
    const own = repeat.perButton ? hudControlScope(scope, index + 1) : {};
    const pass = { ...scope, ...own, index, count };
    return { ...pass, item: resolveValue({ from: 'data', expr: itemExpr }, pass) };
  });
};

export { instanceScopes };
