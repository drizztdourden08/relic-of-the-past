/* @layer bridge-wasm @kind types */
import type { SPRITE_RAM } from './live-sprites.constants';

type SpriteTable = Record<keyof typeof SPRITE_RAM, Uint8Array>;

export type { SpriteTable };
