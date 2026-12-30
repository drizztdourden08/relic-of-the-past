/* @layer bridge-wasm @kind logic */
import { NAMELESS_GIVER_LINES } from '../receipt-text/giver-lines';
import type { GiverLine } from '../receipt-text/giver-lines';
import type { SellerWords } from '../world/sellers';
import type { ToldByLine } from './hint-messages.type';

const toldByGiver = ({ location, says, beforeSale }: GiverLine, words: SellerWords = 'names'): ToldByLine | undefined => {
  if (NAMELESS_GIVER_LINES.has(says)) return undefined;
  const locations = [location];
  if (beforeSale !== true || words === 'names') return { locations, as: 'name' };
  return words === 'silent' ? undefined : { locations, as: 'kind' };
};

export { toldByGiver };
