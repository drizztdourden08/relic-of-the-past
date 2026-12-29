/* @layer shared-game @kind constants */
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

const choicesOf = (items: Readonly<Record<string, ItemId>>): readonly SettingChoice[] =>
  Object.entries(items).map(([value, item]) => ({ value, get label() { return itemNameText(item); } }));

const GEAR_ITEM_CHOICES = choicesOf(GEAR_ITEMS);

const GEAR_BOTTLE_CHOICES = choicesOf(GEAR_BOTTLES);

export { GEAR_BOTTLES, GEAR_BOTTLE_CHOICES, GEAR_ITEMS, GEAR_ITEM_CHOICES };
