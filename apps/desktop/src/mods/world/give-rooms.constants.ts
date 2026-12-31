/* @layer renderer-app @kind constants */
import type { BuiltTables } from '@rotp/mods';

const ASSETS = '/zelda3_assets.dat';

const NO_ROOMS: BuiltTables = { tables: [], rooms: 0, firstEntrance: 0, unseen: [] };

const NOTHING_GIVEN = JSON.stringify({ rooms: [], taken: {} });

export { ASSETS, NO_ROOMS, NOTHING_GIVEN };
