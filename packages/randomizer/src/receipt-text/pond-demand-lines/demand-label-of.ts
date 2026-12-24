/* @layer shared-game @kind logic */
import { PROGRESSIVE_PREFIX } from '../receipt-text.constants';
import { itemText, pluralText } from '../receipt-voice';
import { demandCountOf } from './demand-count-of';
import type { ShopPrice } from '../../world/shops/shop-price.type';
import type { ReceiptVoice } from '../receipt-voice';

const demandLabelOf = (demand: ShopPrice, voice: ReceiptVoice): string => {
  const { amounts, bottles } = voice.texts.demand;
  if (demand.currency === 'bottle') return pluralText(bottles[demand.content], demandCountOf(demand), voice);
  if (demand.currency !== 'item') return pluralText(amounts[demand.currency], demand.amount, voice);
  const { itemName } = demand;
  if (voice.nameOf !== undefined || !itemName.startsWith(PROGRESSIVE_PREFIX)) return itemText(itemName, voice);
  return itemName.slice(PROGRESSIVE_PREFIX.length);
};

export { demandLabelOf };
