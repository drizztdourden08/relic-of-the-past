/* @layer bridge-wasm @kind logic */
import type { CoreCast } from '../../shadow-casting/core-frame';
import { NEAR_FOOT_PX } from './ground-movers.constants';

const hasOwnOval = ({ ground, bottom, height, left, right, ovalLeft, ovalRight }: CoreCast): boolean =>
  ground >= 0 && Math.abs(ground - bottom - height) <= NEAR_FOOT_PX && ovalRight > ovalLeft && ovalLeft <= right && ovalRight >= left;

export { hasOwnOval };
