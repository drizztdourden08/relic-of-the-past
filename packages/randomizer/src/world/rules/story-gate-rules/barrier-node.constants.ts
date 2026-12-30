/* @layer shared-game @kind constants */
import { PEDESTAL_CLAIMED } from '../../gate-events/gate-events.constants';
import { ITEM } from '../../item-ids';
import { FALSE, all, any, has, helper, option, optionSwitch } from '../rule-node-build';
import { ALL_PENDANTS } from './story-gate-items.constants';
import { LIGHT_WORLD_NODE } from './story-gate-nodes.constants';
import { pendantsNode } from './pendants-node';
import type { RuleNode } from '../rule-node.type';

const HAMMER_BREAKS_IT: RuleNode = all(option('itemPower.hammerTowerSeal', true), has(ITEM.hammer));

const BARRIER_GIVES_WAY: RuleNode = optionSwitch('storyGates.barrier', [
  ['pedestal', has(PEDESTAL_CLAIMED)],
  ['pendants', pendantsNode(ALL_PENDANTS)],
  ['lightWorldDungeons', LIGHT_WORLD_NODE],
], FALSE);

const BARRIER_NODE: RuleNode = any(
  all(option('storyGates.barrier', 'sword'), any(helper('hasBeamSword'), HAMMER_BREAKS_IT)),
  all(BARRIER_GIVES_WAY, any(helper('hasSword'), has(ITEM.hammer))),
);

export { BARRIER_NODE };
