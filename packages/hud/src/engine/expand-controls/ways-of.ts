/* @layer shared-hud @kind logic */
import type { HudControlSpot } from '../../types/hud-controls';
import { SAME_LINE } from './expand-controls.constants';
import type { ButtonWay } from './expand-controls.type';

const middleOf = (values: readonly number[]): number => (Math.min(...values) + Math.max(...values)) / 2;

const wayOf = (at: number, middle: number): number => (Math.abs(at - middle) < SAME_LINE ? 0 : Math.sign(at - middle));

const waysOf = (frame: readonly HudControlSpot[]): ((spot: HudControlSpot) => Omit<ButtonWay, 'dpad'>) => {
  const middle = { x: middleOf(frame.map(({ x }) => x)), y: middleOf(frame.map(({ y }) => y)) };
  const sideOf = ({ x, y, way }: HudControlSpot): { x: number; y: number } => (
    { x: way?.[0] ?? wayOf(x, middle.x), y: way?.[1] ?? wayOf(y, middle.y) }
  );
  const isCross = frame.map(sideOf).every(({ x, y }) => (x === 0) !== (y === 0));
  return (spot) => ({ ...sideOf(spot), cross: isCross ? 1 : 0 });
};

export { waysOf };
