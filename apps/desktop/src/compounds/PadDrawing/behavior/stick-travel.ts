/* @layer renderer-components @kind logic */
import type { PadPartState, StickTravel } from '../PadDrawing.type';

const stickTravel = (state: PadPartState, travel: number): StickTravel => {
  const x = state?.x ?? 0;
  const y = state?.y ?? 0;
  const reach = Math.max(1, Math.hypot(x, y));
  return { dx: (x / reach) * travel, dy: (-y / reach) * travel };
};

export { stickTravel };
