/* @layer bridge-wasm @kind constants */
import type { DropId } from '@rotp/randomizer';

const DROP_SPRITE: Readonly<Record<DropId, number>> = {
  'heart': 0xd8, 'rupee': 0xd9, 'blue-rupee': 0xda, 'red-rupee': 0xdb, 'bomb': 0xdc, 'bombs-4': 0xdd, 'bombs-8': 0xde,
  'magic': 0xdf, 'full-magic': 0xe0, 'arrows-5': 0xe1, 'arrows-10': 0xe2, 'fairy': 0xe3,
};

const AS_IN_GAME = -1;

export { AS_IN_GAME, DROP_SPRITE };
