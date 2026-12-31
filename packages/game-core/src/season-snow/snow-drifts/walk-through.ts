/* @layer bridge-wasm @kind logic */
import type { Body } from '../snow-field';
import { ploughSnow } from './plough-snow';
import { pressPrint } from './press-print';
import { ringWall } from './ring-wall';
import { setFoot } from './set-foot';
import { FAST, FIRST_PRINT, LANDING, LOST_PX, MOVES, SOLE, STRIDE, WAY } from './snow-drifts.constants';
import type { DriftState, SettlePlace, Tread } from './snow-drifts.type';
import { throwPowder } from './throw-powder';

const treadOf = (state: DriftState, body: Body): Tread => {
  const { key, x, y, height, weight, halfWidth, halfDepth } = body, known = state.treads.get(key);
  if (known && Math.hypot(known.x - x, known.y - y) <= LOST_PX) return known;
  const tread: Tread = { x, y, way: Math.PI / 2, side: 1 };
  state.treads.set(key, tread);
  if (height === 0 && weight >= SOLE.small) pressPrint(state, { x, y: y - 1, halfWidth: halfWidth * FIRST_PRINT.wide, halfDepth: halfDepth * FIRST_PRINT.deep, press: FIRST_PRINT.press });
  return tread;
};

const landOn = (state: DriftState, { x, y, halfWidth, halfDepth, gait }: Body, tread: Tread): SettlePlace => {
  const isHop = gait === 'hop';
  ringWall(state, { x, y: y - 1, halfWidth: halfWidth * (isHop ? LANDING.hopWide : LANDING.plainWide), halfDepth: halfDepth * (isHop ? LANDING.hopDeep : LANDING.plainDeep), share: LANDING.share, throws: LANDING.throws });
  pressPrint(state, { x, y: y - 1, halfWidth: halfWidth * (isHop ? LANDING.hopPrintWide : LANDING.plainPrintWide), halfDepth: halfDepth * (isHop ? LANDING.hopPrintDeep : LANDING.plainPrintDeep), press: LANDING.print });
  throwPowder(state, { x, y, many: isHop ? LANDING.hopPowder : LANDING.plainPowder, up: LANDING.up, spread: LANDING.spread });
  Object.assign(tread, { x, y });
  return { x, y, reach: LANDING.settle, flat: WAY.flat };
};

const clearWay = (state: DriftState, { x, y, across, down, halfWidth, weight, gait }: Body, isFast: boolean): void => {
  const heavy = Math.min(WAY.mostWeight, weight), moved = { x, across, down };
  if (gait === 'slide') ploughSnow(state, { ...moved, y: y - 1, wide: halfWidth * WAY.slideWide, share: WAY.slideShare, throws: WAY.slideThrow });
  else if (weight < SOLE.small) ploughSnow(state, { ...moved, y: y - 1, wide: WAY.smallWide, share: WAY.smallShare, throws: 0 });
  else ploughSnow(state, { ...moved, y: y - WAY.foot, wide: WAY.wide + heavy * WAY.wideWeight + (isFast ? WAY.fastWider : 0), share: isFast ? WAY.fastShare : WAY.share + heavy * WAY.shareWeight, throws: isFast ? WAY.fastThrow : heavy * WAY.throwWeight });
};

const strideOf = (weight: number, isFast: boolean): number => {
  if (weight < SOLE.small) return STRIDE.small;
  return isFast ? STRIDE.fast : STRIDE.plain + weight * STRIDE.weight;
};

const stepOn = (state: DriftState, body: Body, tread: Tread): SettlePlace | null => {
  const { x, y, across, down, gait, weight } = body, speed = Math.hypot(across, down), isFast = speed > FAST, isMoving = speed > MOVES;
  if (isMoving) {
    tread.way = Math.atan2(down, across);
    clearWay(state, body, isFast);
  }
  if (gait !== 'slide' && Math.hypot(x - tread.x, (y - tread.y) * STRIDE.slant) >= strideOf(weight, isFast)) {
    setFoot(state, { ...body, y: y - WAY.foot }, tread);
    Object.assign(tread, { x, y });
  }
  return isMoving ? { x, y, reach: WAY.settle, flat: WAY.flat } : null;
};

const walkThrough = (state: DriftState, body: Body): SettlePlace | null => {
  const { height, gait, landed } = body, isHop = gait === 'hop';
  if (gait === 'fly') return null;
  const tread = treadOf(state, body);
  if (landed > 0 && (isHop || landed > LANDING.high)) return landOn(state, body, tread);
  return height > 0 || isHop || gait === 'still' ? null : stepOn(state, body, tread);
};

export { walkThrough };
