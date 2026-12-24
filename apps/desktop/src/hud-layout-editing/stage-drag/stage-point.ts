/* @layer renderer-components @kind logic */
import type { StagePoint } from './stage-drag.type';

const stagePoint = (
  event: { clientX: number; clientY: number }, stage: HTMLElement | null, scale: number,
): StagePoint | null => {
  if (!stage || scale <= 0) return null;
  const box = stage.getBoundingClientRect();
  return { x: (event.clientX - box.left) / scale, y: (event.clientY - box.top) / scale };
};

export { stagePoint };
