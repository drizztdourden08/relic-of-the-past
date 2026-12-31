/* @layer renderer-app @kind constants */
const ASSETS = '/zelda3_assets.dat';

const NO_ROOMS = { tables: [], rooms: 0, firstEntrance: 0 } as const;

const NOTHING_GIVEN = JSON.stringify({ rooms: [], taken: {} });

export { ASSETS, NO_ROOMS, NOTHING_GIVEN };
