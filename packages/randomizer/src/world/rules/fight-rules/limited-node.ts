/* @layer shared-game @kind logic */
import { BOMBS_HELD_CHECK } from '../../events/bombs-record.constants';
import { ITEM } from '../../item-ids';
import { retroQuiverNode } from '../derived-nodes/retro-quiver-node';
import { all, any, has, helper, option, seedRef, when } from '../rule-node-build';
import { fightKey } from './fight-keys';
import type { RuleNode } from '../rule-node.type';
import type { FightSide } from './fight-rules.type';

const limitedNode = {
  magic: (side: FightSide, usual: number): RuleNode =>
    helper('canExtendMagic', seedRef(fightKey.needed(side, 'magic', usual))),
  arrows: (side: FightSide, usual: number): RuleNode => all(
    any(has(ITEM.bow), has(ITEM.silverBow)),
    when(
      option('retroBow.enabled', true), retroQuiverNode(),
      helper('projectilesAtLeast', seedRef(fightKey.needed(side, 'arrows', usual))),
    ),
  ),
  bombs: (side: FightSide, usual: number): RuleNode => all(
    helper('explosivesAtLeast', seedRef(fightKey.needed(side, 'bombs', usual))),
    any(option('events.recordAttached', false), has(BOMBS_HELD_CHECK)),
  ),
} as const;

export { limitedNode };
