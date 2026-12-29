/* @layer shared-game @kind constants */
const GROUND = 0x34;
const BUSH = 0x36;
const STONE = 0x20f;
const SIGN = 0x101;
const SLAB = 0x5f6;
const DOUBLE_POST = 0x334;

const FENCE = { post: 0x10a, rail: 0x10b, down: 0x29d, both: 0x3ad } as const;
const HEDGE = { top: 0x3e7, middle: 0x3f6, end: 0x3ea } as const;
const HEDGE_TILES: ReadonlySet<number> = new Set(Object.values(HEDGE));

const STUMP: readonly (readonly [offset: number, tile: number])[] = [[0, 0x8e], [1, 0x8f], [64, 0x98], [65, 0x99]];
const PLANTS: readonly number[] = [0xe1, 0xda, 0xe2, 0x35];

export { BUSH, DOUBLE_POST, FENCE, GROUND, HEDGE, HEDGE_TILES, PLANTS, SIGN, SLAB, STONE, STUMP };
