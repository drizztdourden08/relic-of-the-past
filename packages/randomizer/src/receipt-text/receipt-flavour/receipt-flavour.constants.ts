/* @layer shared-game @kind constants */
import type { FlavourKey } from './receipt-flavour.type';

const DIRECT_FLAVOUR_KEYS: ReadonlySet<string> = new Set<FlavourKey>([
  'heart-piece', 'heart-container', 'bottle', 'crystal', 'pendant', 'triforce',
]);

export { DIRECT_FLAVOUR_KEYS };
