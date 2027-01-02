/* @layer renderer-components @kind logic */
import { performanceGpu } from './performance-gpu';

let durations: Record<string, number> | undefined;

const observeOverlays = (enabled: boolean): void => {
  durations = enabled ? {} : undefined;
};

const overlayStart = (name: string, canvas: HTMLCanvasElement): number => {
  if (!durations) return -1;
  performanceGpu.start(name, canvas);
  return performance.now();
};

const overlayEnd = (name: string, canvas: HTMLCanvasElement, start: number): void => {
  if (!durations || start < 0) return;
  performanceGpu.end(canvas);
  durations[name] = (durations[name] ?? 0) + performance.now() - start;
};

const overlayTimes = (): Record<string, number> => durations ?? {};

const clearOverlayTimes = (): void => {
  if (durations) for (const name in durations) durations[name] = 0;
};

const performanceOverlays = { observe: observeOverlays, start: overlayStart, end: overlayEnd, times: overlayTimes, clear: clearOverlayTimes };

export { performanceOverlays };
