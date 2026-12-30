/* @layer shared-game @kind constants */
import { STORY_EVENT } from '../../events/story-events.constants';
import { DARK_BOSS_EVENTS, LIGHT_BOSS_EVENTS, PEDESTAL } from '../../goal/goal-events.constants';
import { CRYSTAL_ITEMS } from '../../item-groups';
import { ITEM } from '../../item-ids';
import { countGroup, has, seedIs, seedRef, when } from '../rule-node-build';
import { seedKey } from '../seeded-price';
import type { GoalCondition } from '../../goal/goal.type';
import type { RuleNode } from '../rule-node.type';

const enough = (condition: GoalCondition) => seedRef(seedKey.goalNumber(condition));

const bossesNode = (): RuleNode => when(
  seedIs(seedKey.goalBossWorld, 'light'),
  countGroup(LIGHT_BOSS_EVENTS, enough('bosses')),
  when(
    seedIs(seedKey.goalBossWorld, 'dark'),
    countGroup(DARK_BOSS_EVENTS, enough('bosses')),
    countGroup([...LIGHT_BOSS_EVENTS, ...DARK_BOSS_EVENTS], enough('bosses')),
  ),
);

const CONDITION_NODES: Readonly<Record<GoalCondition, () => RuleNode>> = {
  pieces: () => countGroup([ITEM.triforcePiece], enough('pieces')),
  crystals: () => countGroup(CRYSTAL_ITEMS, enough('crystals')),
  pendants: () => countGroup([ITEM.greenPendant, ITEM.redPendant, ITEM.bluePendant], enough('pendants')),
  bosses: bossesNode,
  pedestal: () => ({ op: 'location', location: PEDESTAL }),
  ganon: () => has(STORY_EVENT.ganonBeaten),
};

export { CONDITION_NODES };
