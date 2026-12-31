/* @layer packages @kind logic */
import type { RuleHook } from '../box/rules-box.type';

const HOOK_BITS: Readonly<Record<RuleHook, number>> = {
  frame: 1 << 0,
  pad: 1 << 1,
  hurt: 1 << 2,
  fall: 1 << 3,
  harm: 1 << 4,
  drop: 1 << 5,
  price: 1 << 6,
  walk: 1 << 7,
  music: 1 << 8,
  magic: 1 << 9,
  chest: 1 << 10,
  sprite: 1 << 11,
};

export { HOOK_BITS };
