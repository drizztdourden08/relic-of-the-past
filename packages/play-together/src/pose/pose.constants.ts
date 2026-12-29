/* @layer shared-together @kind constants */
import type { TileRange } from './pose.type';

const POSE_VERSION = 1;
const POSE_BLOCK_BYTES = 100;
const ENTRIES_AT = 40;
const TILES_AT = 24;
const ENTRY_BYTES = 5;
const MAX_ENTRIES = 12;
const TILE_STEP = 0x20;
const LARGE_BIT = 1;
const NINTH_BIT = 2;

const POSE_FLAG = { drawn: 1, indoors: 2, firm: 4, busy: 8, swapped: 16, inFront: 32, bareGear: 64 } as const;

const POSE_LIMIT = { floor: 3, sword: 4, shield: 3, outfit: 4, gloves: 2 } as const;

const BODY_RANGE: TileRange = { first: 0, last: 0x6dc0 };
const PIECE_RANGE: TileRange = { first: 0, last: 0x6fe0 };
const ITEM_RANGE: TileRange = { first: 0x9480, last: 0xa440 };

const TILE_RANGES: readonly TileRange[] = [
  BODY_RANGE, BODY_RANGE, PIECE_RANGE, PIECE_RANGE, { first: 0, last: 0x1e0 }, { first: 0, last: 0x80 }, ITEM_RANGE, ITEM_RANGE,
];

export {
  ENTRIES_AT, ENTRY_BYTES, LARGE_BIT, MAX_ENTRIES, NINTH_BIT, POSE_BLOCK_BYTES, POSE_FLAG, POSE_LIMIT, POSE_VERSION, TILE_RANGES,
  TILE_STEP, TILES_AT,
};
