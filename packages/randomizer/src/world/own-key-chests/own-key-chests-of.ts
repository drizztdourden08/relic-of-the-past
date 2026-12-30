/* @layer shared-game @kind logic */
import { dungeonKeysOf } from '../dungeon-keys';
import { BIG_KEY_CHESTS, KEYS_NEVER_PLACED, SMALL_KEY_CHESTS } from './own-key-chests.constants';
import type { LocationKey } from '../location-key.type';
import type { PartialOptionValues } from '../options.type';

const isPlaced = (value: unknown): boolean => !KEYS_NEVER_PLACED.has(String(value));

const ownKeyChestsOf = (values: PartialOptionValues): LocationKey[] => {
  const { rings, skeleton, bigSkeleton } = dungeonKeysOf(values);
  const small = skeleton || !isPlaced(values['small_key_shuffle']) ? []
    : SMALL_KEY_CHESTS.filter(({ dungeon }) => !rings.has(dungeon)).map(({ chest }) => chest);
  const big = bigSkeleton || !isPlaced(values['big_key_shuffle']) ? [] : BIG_KEY_CHESTS;
  return [...small, ...big];
};

export { ownKeyChestsOf };
