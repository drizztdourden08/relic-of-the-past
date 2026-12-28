/* @layer shared-game @kind logic */
import { FLAVOURS_OF_A_PLACE } from './receipt-flavour.constants';
import type { FlavourKey } from './receipt-flavour.type';

const giverFlavourOf = (key: FlavourKey): FlavourKey => (FLAVOURS_OF_A_PLACE.has(key) ? 'giver' : key);

export { giverFlavourOf };
