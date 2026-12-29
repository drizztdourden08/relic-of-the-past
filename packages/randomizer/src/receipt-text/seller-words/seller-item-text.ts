/* @layer shared-game @kind logic */
import { isForeignItem } from '../../archipelago/foreign-item';
import { familyOfDungeonItem } from '../../world/dungeon-items/dungeon-item-modes';
import { isFillerItem } from '../../world/pool/is-filler-item';
import { PROGRESSION_ITEMS } from '../../world/pool/item-classes.constants';
import { SELLER_PHRASES } from './seller-words.constants';
import type { ItemKey } from '../../world/item-ids';
import type { SellerWords } from '../../world/sellers';
import type { ReceiptVoice } from '../receipt-voice';
import type { SellerPhraseKey } from './seller-words.type';

const worthOf = (item: ItemKey): SellerPhraseKey => {
  if (isForeignItem(item)) return 'foreign';
  const kind = familyOfDungeonItem(item);
  if (PROGRESSION_ITEMS.has(item) || kind === 'smallKey' || kind === 'bigKey') return 'great';
  return isFillerItem(item) && kind === undefined ? 'small' : 'good';
};

const sellerItemText = (
  says: SellerWords, item: ItemKey | undefined, name: string, { language }: ReceiptVoice,
): string => {
  if (says === 'names' || item === undefined) return name;
  return SELLER_PHRASES[language][says === 'silent' ? 'secret' : worthOf(item)];
};

export { sellerItemText };
