/* @layer bridge-wasm @kind constants */
import type { Gait } from './snow-field.type';

const FIELD_CHANNELS = 2;
const PILE = 1;
const THROWN_KIND = 5;
const SPRITE_KIND = 0;
const GAITS: ReadonlyMap<number, Gait> = new Map<number, Gait>([
  ...[0x22, 0x4f, 0x51, 0xc9].map((id) => [id, 'hop'] as const),
  ...[0x0d, 0x18, 0x20, 0x6e, 0x8f].map((id) => [id, 'slide'] as const),
  ...[0x00, 0x01, 0x0f, 0x15, 0x19, 0x23, 0x24, 0x55, 0x6f, 0x79, 0x7f, 0xa8, 0xa9, 0xc8, 0xe3].map((id) => [id, 'fly'] as const),
]);
const DEPTH = { least: 2, most: 6, rim: 2 } as const;
const FULL_TURN = Math.PI * 2;

export { DEPTH, FIELD_CHANNELS, FULL_TURN, GAITS, PILE, SPRITE_KIND, THROWN_KIND };
