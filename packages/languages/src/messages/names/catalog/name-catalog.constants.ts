/* @layer shared-game @kind constants */
import type { NameDeclaration } from '../../variables/types';
import { CHARACTER_NAMES } from './characters.constants';
import { CREATURE_NAMES } from './creatures.constants';
import { ITEM_NAMES } from './items.constants';
import { PLACE_NAMES } from './places.constants';
import { TERM_NAMES } from './terms.constants';

const CATALOG: readonly NameDeclaration[] = [
  ...CHARACTER_NAMES,
  ...ITEM_NAMES,
  ...PLACE_NAMES,
  ...CREATURE_NAMES,
  ...TERM_NAMES,
];

const BY_KEY = new Map(CATALOG.map((declaration) => [declaration.key, declaration]));

export { BY_KEY, CATALOG };
