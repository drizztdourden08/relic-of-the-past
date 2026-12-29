/* @layer shared-game @kind constants */
import { msg } from '@drizztdourden08/brock-core/i18n';
import type { ItemId } from '@rotp/game-data';
import { itemNameText } from '../display-names/item-name-text';
import { ITEM } from '../item-ids';
import { UNHELD_ITEMS } from '../pond/holdable-items.constants';
import { WAY } from '../setting-blocks/setting-words.constants';
import type { SettingChoice } from '../setting-pattern';

const HELP_CHOICES: readonly SettingChoice[] = [
  { value: 'reading', label: msg('randomizer-world:block.tellers.help.reading') },
  { value: 'hint', label: msg('randomizer-world:block.tellers.help.hint') },
  { value: 'clear', label: msg('randomizer-world:block.tellers.help.clear') },
  { value: 'way', label: msg('randomizer-world:block.tellers.help.way') },
];

const PAY_CHOICES: readonly SettingChoice[] = [
  { value: 'rupees', label: msg('randomizer-world:block.tellers.pay.rupees') },
  { value: 'bombs', label: msg('randomizer-world:block.tellers.pay.bombs') },
  { value: 'arrows', label: msg('randomizer-world:block.tellers.pay.arrows') },
  { value: 'hearts', label: msg('randomizer-world:block.tellers.pay.hearts') },
  { value: 'bottle', label: msg('randomizer-world:block.tellers.pay.bottle') },
  { value: 'item', label: msg('randomizer-world:block.tellers.pay.item') },
];

const PICKED_CHOICES: readonly SettingChoice[] = [
  { value: 'next', label: msg('randomizer-world:block.tellers.choice.next') },
  { value: 'nearest', label: msg('randomizer-world:block.tellers.choice.nearest') },
  WAY.bySeed,
];

const TELLS_CHOICES: readonly SettingChoice[] = [
  { value: 'major', label: msg('randomizer-world:block.tellers.tells.major') },
  { value: 'any', label: msg('randomizer-world:block.tellers.tells.any') },
];

const MAJOR_CHOICES: readonly SettingChoice[] = [
  { value: 'by-class', label: msg('randomizer-world:block.tellers.major.by-class') },
  { value: 'custom', label: msg('randomizer-world:block.tellers.major.custom') },
];

const STAY_CHOICES: readonly SettingChoice[] = [
  { value: 'taken', label: msg('randomizer-world:block.tellers.stays.taken') },
  { value: 'minutes', label: msg('randomizer-world:block.tellers.stays.minutes') },
];

const MAJOR_ITEMS: Readonly<Record<string, readonly ItemId[]>> = {
  'lamp': [ITEM.lamp],
  'boots': [ITEM.pegasusBoots],
  'flippers': [ITEM.flippers],
  'hookshot': [ITEM.hookshot],
  'hammer': [ITEM.hammer],
  'fire-rod': [ITEM.fireRod],
  'ice-rod': [ITEM.iceRod],
  'book': [ITEM.bookOfMudora],
  'net': [ITEM.bugCatchingNet],
  'mirror': [ITEM.magicMirror],
  'moon-pearl': [ITEM.moonPearl],
  'cape': [ITEM.cape],
  'somaria': [ITEM.caneOfSomaria],
  'byrna': [ITEM.caneOfByrna],
  'bombos': [ITEM.bombos],
  'ether': [ITEM.ether],
  'quake': [ITEM.quake],
  bow: [ITEM.bow, ITEM.silverBow, ITEM.progressiveBow, ITEM.progressiveBowAlt],
  gloves: [ITEM.powerGlove, ITEM.titansMitts, ITEM.progressiveGlove],
  sword: [ITEM.fighterSword, ITEM.masterSword, ITEM.temperedSword, ITEM.goldenSword, ITEM.progressiveSword],
  flute: [ITEM.flute, ITEM.activatedFlute, ITEM.progressiveOcarina],
  shovel: [ITEM.shovel],
  mushroom: [ITEM.mushroom],
  powder: [ITEM.magicPowder],
};

const MAJOR_ITEM_CHOICES: readonly SettingChoice[] = Object.entries(MAJOR_ITEMS).flatMap(([value, [item]]) => (item === undefined ? [] : [{
  value, get label() { return itemNameText(item); },
}]));

const SHOWN_ITEM_CHOICES = MAJOR_ITEM_CHOICES.filter(({ value }) => MAJOR_ITEMS[value]?.every((item) => !UNHELD_ITEMS.has(item)));

export {
  HELP_CHOICES, MAJOR_CHOICES, MAJOR_ITEMS, MAJOR_ITEM_CHOICES, PAY_CHOICES, PICKED_CHOICES, SHOWN_ITEM_CHOICES, STAY_CHOICES, TELLS_CHOICES,
};
