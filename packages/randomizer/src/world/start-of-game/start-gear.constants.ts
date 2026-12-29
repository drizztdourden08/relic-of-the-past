/* @layer shared-game @kind constants */
import type { ItemId } from '@rotp/game-data';
import { itemNameText } from '../display-names/item-name-text';
import { ITEM } from '../item-ids';
import type { SettingChoice } from '../setting-pattern';

const START_GEAR: Readonly<Record<string, ItemId>> = {
  'lamp': ITEM.lamp,
  'boots': ITEM.pegasusBoots,
  'flippers': ITEM.flippers,
  'hookshot': ITEM.hookshot,
  'hammer': ITEM.hammer,
  'fire-rod': ITEM.fireRod,
  'ice-rod': ITEM.iceRod,
  'book': ITEM.bookOfMudora,
  'net': ITEM.bugCatchingNet,
  'mirror': ITEM.magicMirror,
  'moon-pearl': ITEM.moonPearl,
  'cape': ITEM.cape,
  'somaria': ITEM.caneOfSomaria,
  'byrna': ITEM.caneOfByrna,
  'bombos': ITEM.bombos,
  'ether': ITEM.ether,
  'quake': ITEM.quake,
};

const START_GEAR_CHOICES: readonly SettingChoice[] = Object.entries(START_GEAR).map(([value, item]) => ({
  value, get label() { return itemNameText(item); },
}));

const MOST_DRAWN = 5;

const START_RUPEES = { min: 0, max: 500, step: 50 } as const;

export { MOST_DRAWN, START_GEAR, START_GEAR_CHOICES, START_RUPEES };
