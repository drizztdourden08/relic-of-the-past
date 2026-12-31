/* @layer bridge-wasm @kind constants */
const LINK_KIND = 16;
const SPRITE_KIND = 0;
const BODY_KINDS: ReadonlySet<number> = new Set([SPRITE_KIND, 1, 5, LINK_KIND, 17]);
const LINK_PLACE = { x: 8, foot: 23, middle: 16, width: 14 } as const;
const OVAL_REACH = 8;
const SMOOTH = 0.25;
const JUMP_PX = 24;
const FORGET_PICTURES = 4;
const WIDTH = { least: 2, most: 12 } as const;
const PLAIN_WEIGHT = 0.8;
const LINK_WEIGHT = 1;
const WEIGHTS: ReadonlyMap<number, number> = new Map([
  [0x0b, 0.35], [0x41, 1.5], [0x42, 1.5], [0x43, 1.7], [0x44, 1.7], [0x45, 1.5], [0x46, 1.5], [0x48, 1.5], [0x49, 1.5], [0x4a, 1.5], [0x4b, 1.4],
  [0x51, 3], [0x6a, 2.2], [0x6d, 0.3], [0xc9, 1.4], [0xd0, 2.4],
]);
const FACINGS: readonly number[] = [-Math.PI / 2, Math.PI / 2, Math.PI, 0];
const SWING = { middle: 4.5, perFrame: 0.26, arc: 0.95 } as const;
const SPIN = { perPicture: 0.42, arc: 2.2, further: 5 } as const;
const REACH = { least: 20, perSword: 2 } as const;
const FACT_WORDS = { x: 0, y: 1, facing: 2, sword: 3, swingFrame: 4, isSpinning: 5, bombs: 6 } as const;
const BOMB_SLOTS = 10;
const BOMB_WORDS = 3;

export {
  BODY_KINDS, BOMB_SLOTS, BOMB_WORDS, FACINGS, FACT_WORDS, FORGET_PICTURES, JUMP_PX, LINK_KIND, LINK_PLACE, LINK_WEIGHT, OVAL_REACH, PLAIN_WEIGHT, REACH, SMOOTH, SPIN,
  SPRITE_KIND, SWING, WEIGHTS, WIDTH,
};
