/* @layer shared-game @kind logic */
import { CRYSTAL_ITEMS } from '../../item-groups';
import { countGroup, option, optionRef, when } from '../rule-node-build';
import { DARK_WORLD_CLEARED } from '../../gate-events/gate-events.constants';
import type { RuleNode } from '../rule-node.type';

const countGateNode = (gate: 'tower' | 'ganon'): RuleNode => when(
  option(`storyGates.${gate}.kind`, 'darkWorldDungeons'),
  countGroup(DARK_WORLD_CLEARED, optionRef(`storyGates.${gate}.count`)),
  countGroup(CRYSTAL_ITEMS, optionRef(`storyGates.${gate}.crystals`)),
);

export { countGateNode };
