/* @layer shared-game @kind constants */
import { ITEM } from '../../../item-ids';
import {
  allOf, anyOf, hasItem,
} from '../../combinators';
import {
  arrows, bombs, canGetGoodBee, hasBeamSword, hasFireSource, hasMeleeWeapon, hasSword, magic,
} from '../../helper-rules';
import { compileRule } from '../../rule-eval';
import { all, has, option } from '../../rule-node-build';
import { FINAL_FIGHT_SILVER_HITS } from '../../../final-fight.constants';
import {
  TOUGH_ARMOS, TOUGH_ARRGHUS, TOUGH_BLIND, TOUGH_HELMASAUR, TOUGH_KHOLDSTARE, TOUGH_LANMOLAS, TOUGH_LAST_FIGHT,
  TOUGH_MOTHULA, TOUGH_TRINEXX, TOUGH_VITREOUS,
} from './bosses-tough.constants';
import { fightRuleOf } from './fight-rule-of';
import type { ActorId } from '@rotp/game-data';
import type { Rule } from '../../../world.type';

const armosDefeat: Rule = anyOf(
  hasMeleeWeapon,
  arrows(),
  allOf(hasItem(ITEM.caneOfSomaria), magic(10)),
  allOf(hasItem(ITEM.caneOfByrna), magic(16)),
  allOf(hasItem(ITEM.iceRod), magic(32)),
  allOf(hasItem(ITEM.fireRod), magic(32)),
  hasItem(ITEM.blueBoomerang),
  hasItem(ITEM.redBoomerang),
);

const lanmolasDefeat: Rule = anyOf(
  hasMeleeWeapon,
  hasItem(ITEM.fireRod),
  hasItem(ITEM.iceRod),
  hasItem(ITEM.caneOfSomaria),
  hasItem(ITEM.caneOfByrna),
  arrows(),
);

const moldormDefeat: Rule = hasMeleeWeapon;

const helmasaurDefeat: Rule = allOf(
  anyOf(bombs(5), hasItem(ITEM.hammer)),
  anyOf(hasSword, arrows()),
);

const arrghusDefeat: Rule = allOf(
  hasItem(ITEM.hookshot),
  anyOf(
    hasMeleeWeapon,
    allOf(hasItem(ITEM.fireRod), anyOf(arrows(), magic(12))),
    allOf(hasItem(ITEM.iceRod), anyOf(arrows(), magic(16))),
  ),
);

const mothulaDefeat: Rule = anyOf(
  hasMeleeWeapon,
  allOf(hasItem(ITEM.fireRod), magic(10)),
  allOf(hasItem(ITEM.caneOfSomaria), magic(16)),
  allOf(hasItem(ITEM.caneOfByrna), magic(16)),
  canGetGoodBee,
);

const blindDefeat: Rule = anyOf(hasMeleeWeapon, hasItem(ITEM.caneOfSomaria), hasItem(ITEM.caneOfByrna));

const kholdstareDefeat: Rule = allOf(
  anyOf(hasItem(ITEM.fireRod), allOf(hasItem(ITEM.bombos), hasSword)),
  anyOf(hasMeleeWeapon, allOf(hasItem(ITEM.fireRod), magic(20))),
);

const vitreousDefeat: Rule = anyOf(
  allOf(arrows(), bombs(10)),
  arrows(35),
  hasItem(ITEM.silverBow),
  hasMeleeWeapon,
);

const trinexxDefeat: Rule = allOf(
  hasItem(ITEM.fireRod),
  hasItem(ITEM.iceRod),
  anyOf(
    hasItem(ITEM.hammer),
    hasItem(ITEM.temperedSword),
    hasItem(ITEM.goldenSword),
    allOf(hasItem(ITEM.masterSword), magic(16)),
    allOf(hasSword, magic(32)),
  ),
);

const agahnimDefeat: Rule = anyOf(hasSword, hasItem(ITEM.hammer), hasItem(ITEM.bugCatchingNet));

const lastFightTakesHammer: Rule = compileRule(all(option('itemPower.hammerLastFight', true), has(ITEM.hammer)));

const ganonDefeat: Rule = fightRuleOf(allOf(
  anyOf(hasBeamSword, lastFightTakesHammer),
  hasFireSource,
  hasItem(ITEM.silverBow),
  arrows(FINAL_FIGHT_SILVER_HITS),
), TOUGH_LAST_FIGHT);

const armosFight = fightRuleOf(armosDefeat, TOUGH_ARMOS);

const lanmolasFight = fightRuleOf(lanmolasDefeat, TOUGH_LANMOLAS);

const moldormFight = fightRuleOf(moldormDefeat);

const trinexxFight = fightRuleOf(trinexxDefeat, TOUGH_TRINEXX);

const BOSS_RULES: ReadonlyMap<ActorId, Rule> = new Map<ActorId, Rule>([
  ['actor-138', armosFight],
  ['actor-139', lanmolasFight],
  ['actor-137', moldormFight],
  ['actor-143', fightRuleOf(helmasaurDefeat, TOUGH_HELMASAUR)],
  ['actor-142', fightRuleOf(arrghusDefeat, TOUGH_ARRGHUS)],
  ['actor-141', fightRuleOf(mothulaDefeat, TOUGH_MOTHULA)],
  ['actor-149', fightRuleOf(blindDefeat, TOUGH_BLIND)],
  ['actor-144', fightRuleOf(kholdstareDefeat, TOUGH_KHOLDSTARE)],
  ['actor-145', fightRuleOf(vitreousDefeat, TOUGH_VITREOUS)],
  ['actor-146', trinexxFight],
  ['actor-147', trinexxFight],
  ['actor-148', trinexxFight],
  ['actor-140', fightRuleOf(agahnimDefeat)],
]);

const FINAL_TOWER_SUB_BOSSES = {
  bottom: armosFight,
  middle: lanmolasFight,
  top: moldormFight,
} as const;

export { BOSS_RULES, FINAL_TOWER_SUB_BOSSES, ganonDefeat, lastFightTakesHammer };
