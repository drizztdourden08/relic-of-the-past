/* @layer shared-game @kind constants */
import { ITEM } from '../../../item-ids';
import { canCrossDarkRoom } from '../../../dark-rooms/can-cross-dark-room';
import { HERO_ENTRY_PRICE, PALACE_ENTRY_PRICE, PALACE_LOCATION, PALACE_SWORDS } from '../../../four-sword-palace';
import { STORY_EVENT, storyEvent } from '../../../events';
import { PALACE_FOR_ALL, PALACE_FOR_HEROES } from '../../gba-rules/gba-conditions.constants';
import { allOf, anyOf, hasItem } from '../../combinators';
import { arrows, canActivateCrystalSwitch, hasFireSource, kill } from '../../helper-rules';
import { canAfford } from '../../prices/can-afford';
import { PALACE_ARENAS } from '../../../boss-arenas';
import { arenaDefeat, fightRuleOf } from '../bosses';
import type { RuleEntry } from '../../rule-entry.type';

const MAP_CHAMBER_GUARDS = 2;

const DARK_LINKS_DEFEAT = anyOf(hasItem(ITEM.temperedSword), hasItem(ITEM.goldenSword), hasItem(ITEM.hammer));

const PALACE_RULES: readonly RuleEntry[] = [
  {
    kind: 'exit', target: 'Palace of the Four Sword', mode: 'set',
    rule: anyOf(
      allOf(PALACE_FOR_ALL, canAfford(PALACE_ENTRY_PRICE)),
      allOf(PALACE_FOR_HEROES, storyEvent(STORY_EVENT.ganonBeaten), canAfford(HERO_ENTRY_PRICE)),
    ),
  },
  { kind: 'exit', target: 'Palace of the Four Sword Water Wing', mode: 'set', rule: hasItem(ITEM.flippers) },
  {
    kind: 'exit', target: 'Palace of the Four Sword East Dark Wing', mode: 'set',
    rule: allOf(canCrossDarkRoom, hasItem(ITEM.caneOfSomaria), hasItem(ITEM.hookshot), arrows()),
  },
  {
    kind: 'exit', target: 'Palace of the Four Sword West Dark Wing', mode: 'set',
    rule: allOf(canCrossDarkRoom, hasItem(ITEM.caneOfSomaria), hasItem(ITEM.hookshot), canActivateCrystalSwitch),
  },
  {
    kind: 'exit', target: 'Palace of the Four Sword North Wing', mode: 'set',
    rule: allOf(hasItem(ITEM.hookshot), hasItem(ITEM.hammer), canActivateCrystalSwitch),
  },
  {
    kind: 'exit', target: 'Palace of the Four Sword Barrier', mode: 'set',
    rule: allOf(...PALACE_SWORDS.map((sword) => hasItem(sword))),
  },
  { kind: 'location', target: PALACE_LOCATION.arrghusPedestal, mode: 'set', rule: arenaDefeat(PALACE_ARENAS.arrghus) },
  { kind: 'location', target: PALACE_LOCATION.helmasaurPedestal, mode: 'set', rule: arenaDefeat(PALACE_ARENAS.helmasaur) },
  { kind: 'location', target: PALACE_LOCATION.mothulaPedestal, mode: 'set', rule: arenaDefeat(PALACE_ARENAS.mothula) },
  { kind: 'location', target: PALACE_LOCATION.blindPedestal, mode: 'set', rule: arenaDefeat(PALACE_ARENAS.blind) },
  { kind: 'location', target: PALACE_LOCATION.darkLinks, mode: 'set', rule: fightRuleOf(DARK_LINKS_DEFEAT) },
  { kind: 'location', target: PALACE_LOCATION.mapChest, mode: 'set', rule: kill(MAP_CHAMBER_GUARDS) },
  { kind: 'location', target: PALACE_LOCATION.compassChest, mode: 'set', rule: hasFireSource },
];

export { PALACE_RULES };
