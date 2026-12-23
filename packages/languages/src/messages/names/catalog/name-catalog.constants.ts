/* @layer shared-game @kind constants */
import type { NameDeclaration } from '../../variables/types';
import { CHARACTER_NAMES } from './characters';
import { CREATURE_NAMES } from './creatures';
import { ITEM_NAMES } from './items';
import { PLACE_NAMES } from './places';
import { TERM_NAMES } from './terms';

const CATALOG: readonly NameDeclaration[] = [
  ...CHARACTER_NAMES,
  ...ITEM_NAMES,
  ...PLACE_NAMES,
  ...CREATURE_NAMES,
  ...TERM_NAMES,
];

const BY_KEY = new Map(CATALOG.map((declaration) => [declaration.key, declaration]));

export { BY_KEY, CATALOG };
