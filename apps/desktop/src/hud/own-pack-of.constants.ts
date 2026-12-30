/* @layer renderer-lib @kind constants */
const SNES_PACK_ID = 'snes';
const SNES_PAD_PACK_ID = 'snes-pad';
const GAMECUBE_PACK_ID = 'gc';

const SNES_PAD_FACE = { SOUTH: 'snes-b', EAST: 'snes-a', WEST: 'snes-y', NORTH: 'snes-x' } as const;

export { GAMECUBE_PACK_ID, SNES_PACK_ID, SNES_PAD_FACE, SNES_PAD_PACK_ID };
