/* @layer bridge-wasm @kind logic */
import type { FallFoot } from '../../water-ground';
import { JET_DROP, JET_HALF, MIDDLE_LIFT, SIDE_LIFT } from './froth.constants';

const halfOf = ({ left, right, isJet }: FallFoot): number => (isJet ? JET_HALF : (right - left) / 2);

const landingLine = (foot: FallFoot, share: number): number => {
  const bow = share * share;
  return foot.isJet ? foot.y + JET_DROP * (1 - bow) : foot.y - MIDDLE_LIFT - (SIDE_LIFT - MIDDLE_LIFT) * bow;
};

export { halfOf, landingLine };
