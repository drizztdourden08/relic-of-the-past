/* @layer renderer-lib @kind logic */
import { AXIS_STEPS } from './input-display.constants';
import type { PadReading } from './input-display.type';

const stepped = (value: number): number => Math.round(value * AXIS_STEPS) / AXIS_STEPS;

const sameList = <T>(a: readonly T[], b: readonly T[]): boolean => a.length === b.length && a.every((value, at) => value === b[at]);

const steadyReading = (last: PadReading | undefined, live: PadReading): PadReading => {
  const axes = live.axes.map(stepped);
  if (last && sameList(last.buttons, live.buttons) && sameList(last.axes, axes)) return last;
  return { buttons: [...live.buttons], axes };
};

export { steadyReading };
