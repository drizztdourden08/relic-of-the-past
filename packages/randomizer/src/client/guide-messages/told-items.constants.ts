/* @layer bridge-wasm @kind constants */
import { CRYSTAL_ITEMS } from '../../world/item-groups';
import { ITEM } from '../../world/item-ids';

const TOLD: Readonly<Record<
  'crystals' | 'bows' | 'swords' | 'flutes' | 'pearl' | 'iceRod' | 'book' | 'flippers' | 'bluePendant', ReadonlySet<string>
>> = {
  crystals: new Set(CRYSTAL_ITEMS),
  bows: new Set([ITEM.bow, ITEM.progressiveBow, ITEM.progressiveBowAlt]),
  swords: new Set([ITEM.masterSword, ITEM.progressiveSword]),
  flutes: new Set([ITEM.flute, ITEM.activatedFlute, ITEM.progressiveOcarina]),
  pearl: new Set([ITEM.moonPearl]),
  iceRod: new Set([ITEM.iceRod]),
  book: new Set([ITEM.bookOfMudora]),
  flippers: new Set([ITEM.flippers]),
  bluePendant: new Set([ITEM.bluePendant]),
};

export { TOLD };
