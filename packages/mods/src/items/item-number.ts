/* @layer packages @kind logic */
import { FIRST_ITEM_NUMBER } from './mod-items.constants';

const itemNumber = (item: number | string, own: Readonly<Record<string, number>>): number => {
  if (typeof item === 'number') return item;
  const number = own[item];
  if (number === undefined) throw new Error(`The item ${item} has no number.`);
  return FIRST_ITEM_NUMBER + number;
};

export { itemNumber };
