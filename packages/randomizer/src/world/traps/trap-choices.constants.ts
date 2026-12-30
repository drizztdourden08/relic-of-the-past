/* @layer shared-game @kind constants */
import { msg } from '@drizztdourden08/brock-core/i18n';
import { TRAP_ITEMS } from '@rotp/game-data';
import type { ItemId } from '@rotp/game-data';
import { itemNameText } from '../display-names/item-name-text';
import { ITEM } from '../item-ids';
import type { SettingChoice, SettingShares } from '../setting-pattern';
import type { TrapKind } from './traps.type';

const TRAP_CHOICES: readonly SettingChoice[] = [
  { value: 'bees', get label() { return itemNameText(TRAP_ITEMS.bees); }, help: msg('randomizer-world:block.traps.kind.bees.help') },
  { value: 'bomb', get label() { return itemNameText(TRAP_ITEMS.bomb); }, help: msg('randomizer-world:block.traps.kind.bomb.help') },
  { value: 'pain', get label() { return itemNameText(TRAP_ITEMS.pain); }, help: msg('randomizer-world:block.traps.kind.pain.help') },
  { value: 'bunny', get label() { return itemNameText(TRAP_ITEMS.bunny); }, help: msg('randomizer-world:block.traps.kind.bunny.help') },
  { value: 'dizzy', get label() { return itemNameText(TRAP_ITEMS.dizzy); }, help: msg('randomizer-world:block.traps.kind.dizzy.help') },
  { value: 'thief', get label() { return itemNameText(TRAP_ITEMS.thief); }, help: msg('randomizer-world:block.traps.kind.thief.help') },
  { value: 'magic', get label() { return itemNameText(TRAP_ITEMS.magic); }, help: msg('randomizer-world:block.traps.kind.magic.help') },
  { value: 'bag', get label() { return itemNameText(TRAP_ITEMS.bag); }, help: msg('randomizer-world:block.traps.kind.bag.help') },
];

const START_KINDS: SettingShares = { bees: 30, bomb: 10, pain: 10, bunny: 10, dizzy: 10, thief: 10, magic: 10, bag: 10 };

const LASTING_KINDS: readonly TrapKind[] = ['bunny', 'dizzy'];

const TAKING_KINDS: readonly TrapKind[] = ['pain', 'thief', 'magic', 'bag'];

const TRAP_LOOK = { itself: 'itself', good: 'good', mixed: 'mixed' } as const;

const LOOK_CHOICES: readonly SettingChoice[] = [
  { value: TRAP_LOOK.itself, label: msg('randomizer-world:block.traps.look.itself') },
  { value: TRAP_LOOK.good, label: msg('randomizer-world:block.traps.look.good') },
  { value: TRAP_LOOK.mixed, label: msg('randomizer-world:block.traps.look.mixed') },
];

const LOOK_COUNT = 8;

const GOOD_LOOKS: readonly ItemId[] = [
  ITEM.hookshot, ITEM.hammer, ITEM.fireRod, ITEM.iceRod, ITEM.lamp, ITEM.cape, ITEM.magicMirror, ITEM.flippers, ITEM.moonPearl,
  ITEM.bookOfMudora, ITEM.caneOfSomaria, ITEM.caneOfByrna, ITEM.pegasusBoots, ITEM.powerGlove, ITEM.bugCatchingNet, ITEM.flute,
];

const SHARE_STEP = 5;

const TAKE_STEP = 10;

export {
  GOOD_LOOKS, LASTING_KINDS, LOOK_CHOICES, LOOK_COUNT, SHARE_STEP, START_KINDS, TAKE_STEP, TAKING_KINDS, TRAP_CHOICES, TRAP_LOOK,
};
