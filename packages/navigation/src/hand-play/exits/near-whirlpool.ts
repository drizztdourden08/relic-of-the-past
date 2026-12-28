/* @layer bridge-wasm @kind logic */
import type { Whirlpool } from '@rotp/game-core';
import type { WorldPoint } from '../hand-play.type';
import { WHIRL_HIGH_PX, WHIRL_RISE_PX, WHIRL_WIDE_PX } from './exits.constants';

const nearWhirlpool = ({ x, y }: WorldPoint, { at }: Whirlpool): boolean =>
  Math.abs(x - at.x) <= WHIRL_WIDE_PX && Math.abs(y - at.y + WHIRL_RISE_PX) <= WHIRL_HIGH_PX;

export { nearWhirlpool };
