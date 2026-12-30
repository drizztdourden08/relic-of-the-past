/* @layer bridge-wasm @kind constants */
const EDGE_ENTRY = 0xd9;
const SHINE_ENTRY = 0xda;
const SWORD_MEMORY = { level: 0xf359, playerState: 0x5d, effects: 0xc4a, gifts: 0xc5e } as const;
const EFFECT_SLOTS = 10;
const SWORD_GIFT = 0x35;
const ANY_GIFT = 0x22;
const SWORD_ITEMS: ReadonlySet<number> = new Set([1, 2, 3]);
const GIFT_CAST = 4;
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
  ANY_GIFT, BODY_UP, CHANNEL, EDGE_ENTRY, EFFECT_SLOTS, FIRST_GLOWING, GIFT_CAST, HALO_PX, LAST_GLOWING, LEVEL_POWER, LINK_CAST, PALE_LIGHT, PATCH_SIDE, SHINE_ENTRY, SPINNING, SPRITE_LAYER, SWORD_GIFT, SWORD_ITEMS, SWORD_MEMORY, TIP_PIXELS,
};
