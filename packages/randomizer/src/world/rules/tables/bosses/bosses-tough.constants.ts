/* @layer shared-game @kind constants */
import { ITEM } from '../../../item-ids';
import { FINAL_FIGHT_SILVER_HITS } from '../../../final-fight.constants';
import { limitedNode } from '../../fight-rules';
import { all, any, has, hasAny, helper, option } from '../../rule-node-build';
import type { RuleNode } from '../../rule-node.type';

const magic = (usual: number): RuleNode => limitedNode.magic('bosses', usual);

const arrows = (usual: number): RuleNode => limitedNode.arrows('bosses', usual);

const bombs = (usual: number): RuleNode => limitedNode.bombs('bosses', usual);

const MELEE = helper('hasMeleeWeapon');

const TOUGH_ARMOS: RuleNode = any(
  MELEE,
  arrows(18),
  all(has(ITEM.caneOfSomaria), magic(10)),
  all(has(ITEM.caneOfByrna), magic(16)),
  all(hasAny([ITEM.iceRod, ITEM.fireRod]), magic(32)),
  hasAny([ITEM.blueBoomerang, ITEM.redBoomerang]),
);

const TOUGH_LANMOLAS: RuleNode = any(
  MELEE,
  arrows(12),
  all(hasAny([ITEM.fireRod, ITEM.iceRod]), magic(4)),
  all(hasAny([ITEM.caneOfSomaria, ITEM.caneOfByrna]), magic(8)),
);

const TOUGH_HELMASAUR: RuleNode = all(
  any(bombs(5), has(ITEM.hammer)),
  any(helper('hasSword'), arrows(8)),
);

const TOUGH_ARRGHUS: RuleNode = all(
  has(ITEM.hookshot),
  any(
    MELEE,
    all(has(ITEM.fireRod), magic(12)),
    all(has(ITEM.iceRod), magic(16)),
  ),
);

const TOUGH_MOTHULA: RuleNode = any(
  MELEE,
  all(has(ITEM.fireRod), magic(10)),
  all(hasAny([ITEM.caneOfSomaria, ITEM.caneOfByrna]), magic(16)),
);

const TOUGH_BLIND: RuleNode = any(MELEE, all(hasAny([ITEM.caneOfSomaria, ITEM.caneOfByrna]), magic(10)));

const TOUGH_KHOLDSTARE: RuleNode = any(
  all(MELEE, any(all(has(ITEM.fireRod), magic(4)), all(has(ITEM.bombos), helper('hasSword'), magic(2)))),
  all(has(ITEM.fireRod), magic(20)),
);

const TOUGH_VITREOUS: RuleNode = any(
  MELEE,
  all(arrows(10), bombs(10)),
  arrows(35),
  all(has(ITEM.silverBow), arrows(15)),
);

const TOUGH_TRINEXX: RuleNode = all(
  has(ITEM.fireRod),
  has(ITEM.iceRod),
  magic(8),
  any(
    hasAny([ITEM.hammer, ITEM.temperedSword, ITEM.goldenSword]),
    all(has(ITEM.masterSword), magic(16)),
    all(helper('hasSword'), magic(32)),
  ),
);

const TOUGH_LAST_FIGHT: RuleNode = all(
  any(helper('hasBeamSword'), all(option('itemPower.hammerLastFight', true), has(ITEM.hammer))),
  helper('hasFireSource'),
  has(ITEM.silverBow),
  arrows(FINAL_FIGHT_SILVER_HITS),
);

export {
  TOUGH_ARMOS, TOUGH_ARRGHUS, TOUGH_BLIND, TOUGH_HELMASAUR, TOUGH_KHOLDSTARE, TOUGH_LANMOLAS, TOUGH_LAST_FIGHT,
  TOUGH_MOTHULA, TOUGH_TRINEXX, TOUGH_VITREOUS,
};
