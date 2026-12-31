/* @layer shared-game @kind logic */
import { buildWorld } from '../../world/build-world';
import { asksForBottledFinds } from '../../world/rules/bottled-finds';
import { registerRules } from '../../world/rules/register';
import type { RuleNode } from '../../world/rules/rule-node.type';
import type { Rule, World } from '../../world/world.type';
import type { RuleChanges } from './export.type';

const changedIn = (now: ReadonlyMap<string, Rule>, original: ReadonlyMap<string, Rule>): Record<string, RuleNode> => {
  const names = new Set([...now.keys(), ...original.keys()]);
  return Object.fromEntries([...names].flatMap((name): [string, RuleNode][] => {
    const node: RuleNode = now.get(name)?.node ?? { op: 'true' };
    const before: RuleNode = original.get(name)?.node ?? { op: 'true' };
    return JSON.stringify(node) === JSON.stringify(before) ? [] : [[name, node]];
  }));
};

const ruleChangesOf = (world: World): RuleChanges => {
  const { entrances, minigames } = world.options;
  const isAsBuilt = entrances === undefined && minigames?.mazeFindWaits !== true && !asksForBottledFinds(world);
  if (isAsBuilt) return { exits: {}, locations: {}, events: {} };
  const original = buildWorld({
    ...world.options, entrances: undefined, bottledFindsAreFree: true, ...(minigames === undefined ? {} : { minigames: { ...minigames, mazeFindWaits: false } }),
  });
  registerRules(original);
  return {
    exits: changedIn(world.rules, original.rules),
    locations: changedIn(world.locationRules, original.locationRules),
    events: changedIn(world.eventRules, original.eventRules),
  };
};

export { ruleChangesOf };
