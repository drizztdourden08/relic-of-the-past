/* @layer bridge-wasm @kind logic */
import type { Body } from '../snow-field';
import { pressPrint } from './press-print';
import { FAST, SOFT_STEP, SOLE, SPRAY } from './snow-drifts.constants';
import type { DriftState, Tread } from './snow-drifts.type';
import { throwPowder } from './throw-powder';

const spraySnow = (state: DriftState, { x, y }: { x: number; y: number }, aheadX: number, aheadY: number): void => {
  for (const side of [-1, 1]) {
    throwPowder(state, {
      x: x - aheadX * SPRAY.back - aheadY * SPRAY.side * side, y: y - aheadY * SPRAY.back + aheadX * SPRAY.sideDown * side, many: SPRAY.many,
      across: aheadX * SPRAY.ahead - aheadY * side * SPRAY.aside, down: aheadY * SPRAY.aheadDown + aheadX * side * SPRAY.asideDown, up: SPRAY.up, spread: SPRAY.spread,
    });
  }
};

const setFoot = (state: DriftState, { x, y, weight, across, down }: Body, tread: Tread): void => {
  const aheadX = Math.cos(tread.way), aheadY = Math.sin(tread.way), isSmall = weight < SOLE.small, apart = isSmall ? SOLE.smallApart : SOLE.apart + weight * SOLE.apartWeight;
  tread.side = -tread.side;
  const footX = x - aheadY * apart * tread.side * (Math.abs(aheadY) > SOLE.upright ? 1 : SOLE.upright), footY = y + aheadX * apart * SOLE.squash * tread.side;
  if (isSmall) {
    pressPrint(state, { x: footX, y: footY, halfWidth: SOLE.smallWide, halfDepth: SOLE.smallDeep, press: SOLE.smallPress });
    return;
  }
  const size = Math.min(SOLE.mostSize, SOLE.size + weight * SOLE.sizeWeight);
  pressPrint(state, { x: footX, y: footY, halfWidth: (SOLE.wide + Math.abs(aheadX) * SOLE.long) * size, halfDepth: (SOLE.deep + Math.abs(aheadY) * SOLE.long) * size, press: SOLE.press });
  if (Math.hypot(across, down) > FAST) spraySnow(state, { x: footX, y: footY }, aheadX, aheadY);
  else if (state.dice() < SOFT_STEP.chance) throwPowder(state, { x: footX, y: footY, many: SOFT_STEP.many + Math.round(state.dice() * SOFT_STEP.more), across: -aheadX * SOFT_STEP.back, down: -aheadY * SOFT_STEP.back, up: SOFT_STEP.up, spread: SOFT_STEP.spread });
};

export { setFoot };
