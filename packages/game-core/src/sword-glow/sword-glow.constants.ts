/* @layer bridge-wasm @kind constants */
const EDGE_ENTRY = 0xd9;
const SHINE_ENTRY = 0xda;
const SWORD_MEMORY = { level: 0xf359, playerState: 0x5d } as const;
const SPINNING = 3;
const FIRST_GLOWING = 2;
const LAST_GLOWING = 4;
const SPRITE_LAYER = 6;
const LINK_CAST = 16;
const BODY_UP = 11;
const TIP_PIXELS = 3;
const PATCH_SIDE = 72;
const HALO_PX = 7;
const PALE_LIGHT = { day: 0.2, litRoom: 0.6 } as const;
const LEVEL_POWER: ReadonlyMap<number, number> = new Map([[2, 0.9], [3, 1], [4, 1.1]]);
const CHANNEL = { bits: 5, most: 31 } as const;

export {
  BODY_UP, CHANNEL, EDGE_ENTRY, FIRST_GLOWING, HALO_PX, LAST_GLOWING, LEVEL_POWER, LINK_CAST, PALE_LIGHT, PATCH_SIDE, SHINE_ENTRY, SPINNING, SPRITE_LAYER, SWORD_MEMORY, TIP_PIXELS,
};
