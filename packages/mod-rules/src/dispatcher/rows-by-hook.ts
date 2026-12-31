/* @layer packages @kind logic */
import { RULE_HOOKS } from '../box/hooks.constants';
import type { RuleHook } from '../box/rules-box.type';
import type { ActiveRules } from './hook-dispatcher.type';

const rowsByHook = (order: readonly ActiveRules[]): ReadonlyMap<RuleHook, readonly ActiveRules[]> =>
  new Map(RULE_HOOKS.map((hook) => [hook, order.filter(({ box, allowed }) => box.hooks.includes(hook) && allowed.includes(hook))]));

export { rowsByHook };
