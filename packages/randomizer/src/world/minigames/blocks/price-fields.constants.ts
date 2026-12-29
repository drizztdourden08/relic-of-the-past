/* @layer shared-game @kind constants */
import { itemNameText } from '../../display-names/item-name-text';
import { ITEM } from '../../item-ids';
import type { FieldValues, SettingChoice } from '../../setting-pattern';
import type { PriceFields } from './block-fields.type';
import { blockChoice } from './block-choice';
import { blockText } from './block-text';
import { PRICE_KINDS } from './price-kinds.constants';

const BOTTLES: readonly SettingChoice[] = [
  blockChoice('bottle.fairy'),
  { value: 'bee', get label() { return itemNameText(ITEM.bee); } },
  { value: 'red-potion', get label() { return itemNameText(ITEM.redPotion); } },
  { value: 'blue-potion', get label() { return itemNameText(ITEM.bluePotion); } },
  { value: 'green-potion', get label() { return itemNameText(ITEM.greenPotion); } },
];

const asksFor = (kind: string) => ({ price, asks }: FieldValues): boolean =>
  price !== 'original' && Array.isArray(asks) && asks.includes(kind);

const PRICE_FIELDS: PriceFields = {
  price: {
    kind: 'pick', label: blockText('price'), start: 'original',
    of: (['original', 'by-seed', 'every-try', 'rising'] as const).map((value) => blockChoice(`price.${value}`)),
  },
  asks: {
    kind: 'ticks', label: blockText('asks'), start: ['rupees'], shown: ({ price }) => price !== 'original',
    of: PRICE_KINDS.map((value) => blockChoice(`asks.${value}`)),
  },
  rupees: { kind: 'range', label: blockText('rupees'), min: 0, max: 9999, start: [20, 100], shown: asksFor('rupees') },
  bombs: { kind: 'range', label: blockText('bombs'), min: 1, max: 50, start: [1, 10], shown: asksFor('bombs') },
  arrows: { kind: 'range', label: blockText('arrows'), min: 1, max: 70, start: [5, 20], shown: asksFor('arrows') },
  hearts: { kind: 'range', label: blockText('hearts'), min: 1, max: 10, start: [1, 2], shown: asksFor('hearts') },
  bottles: {
    kind: 'ticks', label: blockText('bottles'), of: BOTTLES, start: BOTTLES.map(({ value }) => value), shown: asksFor('bottle'),
  },
  rounds: { kind: 'number', label: blockText('rounds'), min: 2, max: 64, start: 10, shown: ({ price }) => price === 'rising' },
};

export { PRICE_FIELDS };
