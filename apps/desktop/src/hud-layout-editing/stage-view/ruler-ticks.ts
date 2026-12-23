/* @layer renderer-components @kind logic */
import { MINOR_PER_MAJOR, RULER_LABEL_ROOM, RULER_STEPS } from './stage-view.constants';
import type { RulerTick } from './stage-view.type';

const rulerTicks = (length: number, scale: number): RulerTick[] => {
  const major = RULER_STEPS.find((step) => step * scale >= RULER_LABEL_ROOM) ?? RULER_STEPS.at(-1) ?? 1;
  const minor = major / MINOR_PER_MAJOR;
  const count = Math.floor(length / minor);
  return Array.from({ length: count + 1 }, (_unused, index) => ({ at: index * minor, isMajor: index % MINOR_PER_MAJOR === 0 }));
};

export { rulerTicks };
