/* @layer shared-game @kind logic */
import { GATE_BY_CHECK } from '../world/events/event-gates/event-gates.constants';
import { walkRuleNode } from '../world/rules/rule-node-walk';
import type { CheckId } from '@rotp/game-data';
import type { ActToken } from '../world/events/event-gate.type';
import type { CollectionState } from '../world/collection-state';
import type { Exit } from '../world/region.type';
import type { Rule, World } from '../world/world.type';

const waitsFor = (rule: Rule | undefined, act: ActToken): boolean => {
  let found = false;
  if (rule !== undefined) walkRuleNode(rule.node, (node) => { found ||= node.op === 'has' && node.item === act; });
  return found;
};

const exitsBehind = (world: World, act: ActToken): readonly Exit[] => (
  [...world.regions.values()].flatMap(({ exits }) => exits).filter(({ name }) => waitsFor(world.getRule(name), act))
);

const canOpenGate = (world: World, state: CollectionState, id: CheckId): boolean => {
  const gate = GATE_BY_CHECK.get(id);
  if (gate === undefined || gate.precondition?.(state) === false) return false;
  const near = exitsBehind(world, gate.checkId).filter(({ source }) => state.canReachRegion(source));
  state.collect(gate.checkId);
  const opens = near.some(({ name }) => world.getRule(name)?.(state) === true);
  state.remove(gate.checkId);
  return opens;
};

export { canOpenGate };
