/* @layer bridge-wasm @kind constants */
import type { EntryLane } from './entry-lanes.type';

const ENTRY_LANES: readonly EntryLane[] = [
  { walk: 'up', side: 1, gate: 2 },
  { walk: 'up', side: 0, gate: 2 },
  { walk: 'down', side: 1, gate: -1 },
  { walk: 'down', side: 0, gate: -1 },
];
const ENTRY_FAR = 7;
const ENTRY_NEAR = 3;

const BLOCK_CELLS = 2;
const BLOCKS_PER_ROW = 32;

const TOUCH_DOOR_LEFT: ReadonlySet<number> = new Set([
  0xfb, 0x342, 0x359, 0x467, 0x5ef, 0x6bf, 0x7ae, 0x7fb, 0x9d2, 0xa86, 0xbf4, 0xbf7, 0xd34, 0xd35, 0xd36, 0xd37, 0xd38,
  0xd39, 0xd3a, 0xd3b, 0xd3c, 0xd3d, 0xe1b,
]);
const TOUCH_DOOR_RIGHT: ReadonlySet<number> = new Set([
  0xfc, 0x343, 0x35a, 0x468, 0x5f0, 0x6c2, 0x796, 0x7cb, 0x9e6, 0xa87, 0xbf5, 0xbf8, 0xc4c, 0xe1c,
]);

export { BLOCK_CELLS, BLOCKS_PER_ROW, ENTRY_FAR, ENTRY_LANES, ENTRY_NEAR, TOUCH_DOOR_LEFT, TOUCH_DOOR_RIGHT };
