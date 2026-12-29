/* @layer electron-main @kind logic */
import { MS_PER_SECOND, STATUS_INTERVAL_MS } from './server.constants';

const createStatusClock = (onTick: (seconds: number) => void) => {
  const clock: { timer: NodeJS.Timeout | null; at: number } = { timer: null, at: Date.now() };

  const tick = (): void => {
    const seconds = Math.max((Date.now() - clock.at) / MS_PER_SECOND, 1 / MS_PER_SECOND);
    clock.at = Date.now();
    onTick(seconds);
  };

  const stop = (): void => {
    if (clock.timer) clearInterval(clock.timer);
    clock.timer = null;
  };

  const runWhile = (wanted: boolean): void => {
    if (!wanted) return stop();
    clock.timer ??= setInterval(tick, STATUS_INTERVAL_MS);
    return undefined;
  };

  return { tick, runWhile, stop };
};

export { createStatusClock };
