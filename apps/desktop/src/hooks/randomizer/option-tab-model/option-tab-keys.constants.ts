/* @layer renderer-hooks @kind constants */
import { CAPACITY_BONUS_KEYS, CAPACITY_ENABLED_KEY, CAPACITY_PROGRESSIVE_KEY, POND_OPTION_KEYS } from '@rotp/randomizer';

const POND_KEYS: ReadonlySet<string> = new Set(POND_OPTION_KEYS);

const CAPACITY_BLOCK_KEYS: ReadonlySet<string> = new Set([
  CAPACITY_ENABLED_KEY, CAPACITY_PROGRESSIVE_KEY, ...CAPACITY_BONUS_KEYS,
]);

export { CAPACITY_BLOCK_KEYS, POND_KEYS };
