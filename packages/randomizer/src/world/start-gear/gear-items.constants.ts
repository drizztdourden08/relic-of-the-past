/* @layer shared-game @kind constants */
import { msg } from '@drizztdourden08/brock-core/i18n';
import type { ItemId } from '@rotp/game-data';
import { itemNameText } from '../display-names/item-name-text';
import { ITEM } from '../item-ids';
import type { SettingChoice } from '../setting-pattern';

const GEAR_ITEMS: Readonly<Record<string, ItemId>> = {
  'lamp': ITEM.lamp,
  'boots': ITEM.pegasusBoots,
  'flippers': ITEM.flippers,
  'moon-pearl': ITEM.moonPearl,
  'mirror': ITEM.magicMirror,
  'hookshot': ITEM.hookshot,
  'hammer': ITEM.hammer,
  'blue-boomerang': ITEM.blueBoomerang,
  'red-boomerang': ITEM.redBoomerang,
  'powder': ITEM.magicPowder,
  'mushroom': ITEM.mushroom,
  'shovel': ITEM.shovel,
  'net': ITEM.bugCatchingNet,
  'book': ITEM.bookOfMudora,
  'fire-rod': ITEM.fireRod,
  'ice-rod': ITEM.iceRod,
  'somaria': ITEM.caneOfSomaria,
  'byrna': ITEM.caneOfByrna,
  'cape': ITEM.cape,
  'bombos': ITEM.bombos,
  'ether': ITEM.ether,
  'quake': ITEM.quake,
};

const GEAR_BOTTLES: Readonly<Record<string, ItemId>> = {
  'empty': ITEM.bottle,
  'red-potion': ITEM.bottleRedPotion,
  'green-potion': ITEM.bottleGreenPotion,
  'blue-potion': ITEM.bottleBluePotion,
  'fairy': ITEM.bottleFairy,
  'bee': ITEM.bottleBee,
  'good-bee': ITEM.bottleGoodBee,
};

const GEAR_ITEM_CHOICES: readonly SettingChoice[] =
  Object.entries(GEAR_ITEMS).map(([value, item]) => ({ value, get label() { return itemNameText(item); } }));

const GEAR_BOTTLE_CHOICES: readonly SettingChoice[] = [
  { value: 'empty', label: msg('randomizer-world:block.gear.empty') },
  { value: 'red-potion', get label() { return itemNameText(ITEM.redPotion); } },
  { value: 'green-potion', get label() { return itemNameText(ITEM.greenPotion); } },
  { value: 'blue-potion', get label() { return itemNameText(ITEM.bluePotion); } },
  { value: 'fairy', label: msg('randomizer-world:block.minigame.bottle.fairy') },
  { value: 'bee', get label() { return itemNameText(ITEM.bee); } },
  { value: 'good-bee', label: msg('randomizer-world:block.gear.good-bee') },
];

export { GEAR_BOTTLES, GEAR_BOTTLE_CHOICES, GEAR_ITEMS, GEAR_ITEM_CHOICES };
