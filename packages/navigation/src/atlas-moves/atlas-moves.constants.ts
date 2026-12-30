/* @layer bridge-wasm @kind constants */
const CAME = 'came:';
const TILE = 8;
const SPOT_REACH = 3;

const SWAMP_PALACE = 0x25;
const NEEDS_OF_THE_PLACE: ReadonlySet<number> = new Set([SWAMP_PALACE]);

const NOWHERE = { place: 'nowhere', cells: [] } as const;

export { CAME, NEEDS_OF_THE_PLACE, NOWHERE, SPOT_REACH, TILE };
