/* @layer renderer-lib @kind constants */
import type { HiddenWay } from '@rotp/navigation';

const TAG_WAYS: Readonly<Record<number, HiddenWay>> = {
  0x27: 'switch',
  0x3c: 'block',
  0x3e: 'torches',
  ...Object.fromEntries(Array.from({ length: 10 }, (_area, at) => [0x29 + at, 'defeat' as const])),
};

const PLACE_WAYS: Readonly<Record<string, HiddenWay>> = {
  'check-008': 'dig',
  'check-077': 'throw',
  'check-079': 'dig',
  'check-663': 'defeat',
};

const KEY_SPRITES: readonly number[] = [0xe4, 0xe5];
const HEART_SPRITE = 0xea;

const QUARTER_CELLS = 32;

export { HEART_SPRITE, KEY_SPRITES, PLACE_WAYS, QUARTER_CELLS, TAG_WAYS };
