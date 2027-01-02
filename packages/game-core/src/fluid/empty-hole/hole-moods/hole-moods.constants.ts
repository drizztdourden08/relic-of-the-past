/* @layer bridge-wasm @kind constants */
import type { HoleMood } from './hole-moods.type';

const LIFE = { dust: 0, embers: 1, frost: 2 } as const;
const STONE: HoleMood = { mist: [[14, 15, 26], [25, 28, 46], [42, 48, 72]], glint: [120, 130, 170], life: LIFE.dust };
const CAVE: HoleMood = { mist: [[13, 16, 18], [22, 30, 33], [36, 50, 52]], glint: [130, 150, 140], life: LIFE.dust };
const WOOD: HoleMood = { mist: [[10, 18, 12], [16, 30, 18], [28, 46, 26]], glint: [120, 160, 90], life: LIFE.dust };
const TOWER: HoleMood = { mist: [[20, 11, 30], [36, 20, 50], [58, 34, 78]], glint: [170, 130, 200], life: LIFE.dust };
const FIRE: HoleMood = { mist: [[28, 9, 6], [56, 17, 8], [104, 38, 12]], glint: [255, 150, 50], life: LIFE.embers };
const ICE: HoleMood = { mist: [[9, 18, 42], [17, 36, 74], [36, 70, 120]], glint: [190, 230, 255], life: LIFE.frost };
const FIRST_CAVE = 0xdf;
const MOOD_OF_ROOM: ReadonlyMap<number, HoleMood> = new Map([
  ...[0x04, 0x13, 0x14, 0x15, 0x23, 0x24, 0xa4, 0xb4, 0xb5, 0xb6, 0xb7, 0xc4, 0xc5, 0xc6, 0xc7, 0xd5, 0xd6].map((room) => [room, FIRE] as const),
  ...[0x0e, 0x1e, 0x1f, 0x2e, 0x3e, 0x3f, 0x4e, 0x4f, 0x5e, 0x5f, 0x6e, 0x7e, 0x7f, 0x8e, 0x9e, 0x9f, 0xae, 0xaf, 0xbe, 0xbf, 0xce, 0xde].map((room) => [room, ICE] as const),
  ...[0x29, 0x39, 0x49, 0x56, 0x57, 0x58, 0x59, 0x67, 0x68].map((room) => [room, WOOD] as const),
  ...[0x0c, 0x0d, 0x1c, 0x1d, 0x3d, 0x4c, 0x4d, 0x5b, 0x5c, 0x5d, 0x6b, 0x6c, 0x6d, 0x7b, 0x7c, 0x7d, 0x8b, 0x8c, 0x8d, 0x95, 0x96, 0x9b, 0x9c, 0x9d, 0xa5, 0xa6].map((room) => [room, TOWER] as const),
  [0x3c, CAVE],
]);

export { CAVE, FIRST_CAVE, MOOD_OF_ROOM, STONE };
