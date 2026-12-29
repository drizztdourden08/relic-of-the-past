/* @layer shared-run @kind constants */
import type { RaceGroup, RaceItems } from './race-setup.type';

const RACE_VERSION = 1;

const RACE_BLOCK_BYTES = 256 * 1024;

const RACE_NAME_LENGTH = 40;

const RACE_COUNTDOWN_MS = 15_000;

const RACE_SEED_MARK = 'race-';

const RACE_GROUPS: readonly RaceGroup[] = ['gameplay', 'language', 'picture', 'hud', 'sprite', 'names', 'music'];

const RACE_ITEMS: readonly RaceItems[] = ['original', 'randomizer', 'archipelago'];

export { RACE_BLOCK_BYTES, RACE_COUNTDOWN_MS, RACE_GROUPS, RACE_ITEMS, RACE_NAME_LENGTH, RACE_SEED_MARK, RACE_VERSION };
