/* @layer bridge-wasm @kind logic */
import { FRAME_MS, TICK_SLACK } from './live-snow.constants';

const createTicks = (): ((time: number) => number) => {
  const now = { time: -1 };
  return (time) => {
    if (now.time < 0 || time < now.time) now.time = time;
    const ticks = Math.floor((time - now.time) / FRAME_MS + TICK_SLACK);
    if (ticks > 0) now.time = Math.min(time, now.time + ticks * FRAME_MS);
    return ticks;
  };
};

export { createTicks };
