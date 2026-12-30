/* @layer shared-game @kind constants */
import { STORY_EVENT } from '../../events/story-events.constants';
import { DARK_WORLD_CLEARED, ICE_CLEARED, LIGHT_WORLD_CLEARED, MIRE_CLEARED } from '../../gate-events/gate-events.constants';
import { ITEM } from '../../item-ids';
import { TRUE, all, countGroup, has, option, optionSwitch, when } from '../rule-node-build';
import { ALL_PENDANTS } from './story-gate-items.constants';
import { pendantsNode } from './pendants-node';
import type { RuleNode } from '../rule-node.type';

const LIGHT_WORLD_NODE: RuleNode = countGroup(LIGHT_WORLD_CLEARED, LIGHT_WORLD_CLEARED.length);

const PEDESTAL_NODE: RuleNode = optionSwitch('storyGates.pedestal', [
  ['open', TRUE],
  ['onePendant', pendantsNode(1)],
  ['twoPendants', pendantsNode(2)],
  ['anyThreeDungeons', countGroup([...LIGHT_WORLD_CLEARED, ...DARK_WORLD_CLEARED], 3)],
  ['lightWorldDungeons', LIGHT_WORLD_NODE],
], pendantsNode(ALL_PENDANTS));

const ICE_AND_MIRE: RuleNode = all(has(ICE_CLEARED), has(MIRE_CLEARED));

const CRYSTALS_AND_SMITHS: RuleNode = all(
  has(ITEM.crystal5), has(ITEM.crystal6),
  when(option('storyGates.bombShopAsksSmiths', true), has(STORY_EVENT.smithsReunited), TRUE),
);

export { CRYSTALS_AND_SMITHS, ICE_AND_MIRE, LIGHT_WORLD_NODE, PEDESTAL_NODE };
