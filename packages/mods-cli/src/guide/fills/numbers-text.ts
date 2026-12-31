/* @layer packages @kind logic */
import { hexOf } from '../../reference/hex-of';
import { BUTTONS } from '../../reference/tables/buttons.constants';
import { DROPS, FIRST_DROP, ITEMS } from '../../reference/tables/items.constants';
import { PLACES, SPRITE_PLACES } from '../../reference/tables/places.constants';
import type { Place } from '../../reference/tables/places.constants';
import { tableText } from '../table-text';

const placesText = (places: readonly Place[]): string => tableText(['Place', 'Bytes', 'Holds'], places.map(({ at, bytes, holds }) => [`\`${at}\``, bytes, holds]));

const listed = (names: readonly string[], first: number, head: string): string =>
  tableText(['Number', head], names.map((name, at) => [`\`${hexOf(first + at)}\``, name]));

const NUMBERS = new Map<string, () => string>([
  ['items', () => listed(ITEMS, 0, 'Item')],
  ['drops', () => listed(DROPS, FIRST_DROP, 'Thing')],
  ['buttons', () => tableText(['Button', 'Bit'], BUTTONS.map((name, at) => [name, `\`${hexOf(1 << at)}\``]))],
  ['places', () => placesText(PLACES)],
  ['sprite-places', () => placesText(SPRITE_PLACES)],
]);

const numbersText = (name: string): string => {
  const read = NUMBERS.get(name);
  if (read === undefined) throw new Error(`There is no table "${name}".`);
  return read();
};

export { numbersText };
