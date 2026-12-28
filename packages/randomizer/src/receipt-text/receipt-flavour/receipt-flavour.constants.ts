/* @layer shared-game @kind constants */
import type { FlavourKey } from './receipt-flavour.type';

const DIRECT_FLAVOUR_KEYS: ReadonlySet<string> = new Set<FlavourKey>([
  'heart-piece', 'heart-container', 'bottle', 'crystal', 'pendant', 'triforce',
]);

const FLAVOURS_OF_A_PLACE: ReadonlySet<FlavourKey> = new Set<FlavourKey>([
  'standard', 'small-key', 'heart-piece', 'heart-container', 'triforce', 'quiver',
]);

export { DIRECT_FLAVOUR_KEYS, FLAVOURS_OF_A_PLACE };
