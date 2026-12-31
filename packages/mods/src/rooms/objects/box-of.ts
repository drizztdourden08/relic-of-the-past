/* @layer packages @kind logic */
import { LONGEST } from './box-of.constants';
import type { FourNumbers, ObjectShape } from './object-shape.type';

const timesOf = ({ size }: ObjectShape, given: number): readonly [number, number] => {
  if (size === 'one') return [0, 0];
  if (size === 'field') return [given >> 2, given & 3];
  const times = size === 'long' && given === 0 ? LONGEST : given;
  return [times, times];
};

const boxOf = (shape: ObjectShape, given: number): FourNumbers => {
  const [across, down] = timesOf(shape, given);
  const { box: [left, top, right, bottom], grow } = shape;
  return [left + grow[0] * across, top + grow[1] * down, right + grow[2] * across, bottom + grow[3] * down];
};

export { boxOf };
