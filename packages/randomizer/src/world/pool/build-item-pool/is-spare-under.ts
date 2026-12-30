/* @layer shared-game @kind logic */
import { USEFUL_ITEMS } from '../item-classes.constants';
import type { ItemKey } from '../../item-ids';

const isSpareUnder = (isProgression: (item: ItemKey) => boolean) =>
  (item: ItemKey): boolean => !isProgression(item) && !USEFUL_ITEMS.has(item);

export { isSpareUnder };
