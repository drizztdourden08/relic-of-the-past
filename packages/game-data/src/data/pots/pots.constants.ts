/* @layer shared-game-data @kind constants */
import type { PotFile } from './pots.type';

const POT_FILES = import.meta.glob<PotFile>('../../../data/pots.json', { eager: true, import: 'default' });

const FIXED_GROUP = -1;

const POT_SECRET = { nothing: 0, key: 8, switch: 0x88 } as const;

export { FIXED_GROUP, POT_FILES, POT_SECRET };
