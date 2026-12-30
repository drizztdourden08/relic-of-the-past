/* @layer shared-game @kind constants */
import { ITEM } from '../../item-ids';
import { hasBigKey } from '../combinators';
import { COMPASS_ROOM_CHESTS, RANDOMIZER_ROOM_CHESTS } from '../tables/dungeon-final-tower/final-tower-chests.constants';
import { sureWith } from './sure-with';
import type { RuleEntry } from '../rule-entry.type';

const MIRE = ITEM.smallKeyMiseryMire;
const TURTLE = ITEM.smallKeyTurtleRock;
const TOWER = ITEM.smallKeyGanonsTower;

const BIG_DOOR_RULES: readonly RuleEntry[] = [
  { kind: 'exit', target: 'Turtle Rock Big Key Door Reverse', mode: 'add', rule: hasBigKey(ITEM.bigKeyTurtleRock) },
  { kind: 'location', target: 'check-119', mode: 'add', rule: sureWith(ITEM.smallKeyEasternPalace, 2) },
  { kind: 'location', target: 'check-219', mode: 'add', rule: sureWith(MIRE, 5) },
  { kind: 'exit', target: 'Misery Mire (West)', mode: 'add', rule: sureWith(MIRE, 6) },
  { kind: 'exit', target: 'Turtle Rock (Chain Chomp Room) (South)', mode: 'add', rule: sureWith(TURTLE, 5) },
  { kind: 'exit', target: 'Turtle Rock (Pokey Room) (South)', mode: 'add', rule: sureWith(TURTLE, 6) },
  { kind: 'exit', target: 'Ganons Tower (Map Room)', mode: 'add', rule: sureWith(TOWER, 8) },
  { kind: 'exit', target: 'Ganons Tower (Firesnake Room)', mode: 'add', rule: sureWith(TOWER, 7) },
  { kind: 'exit', target: 'Ganons Tower (Tile Room) Key Door', mode: 'add', rule: sureWith(TOWER, 7) },
  { kind: 'exit', target: 'Ganons Tower (Bottom) (East)', mode: 'add', rule: sureWith(TOWER, 7) },
  ...RANDOMIZER_ROOM_CHESTS.map((target): RuleEntry => ({ kind: 'location', target, mode: 'add', rule: sureWith(TOWER, 8) })),
  ...COMPASS_ROOM_CHESTS.map((target): RuleEntry => ({ kind: 'location', target, mode: 'add', rule: sureWith(TOWER, 7) })),
];

export { BIG_DOOR_RULES };
