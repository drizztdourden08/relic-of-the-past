/* @layer renderer-components @kind logic */
let durations: Record<string, number> | undefined;

const observeOverlays = (enabled: boolean): void => {
  durations = enabled ? {} : undefined;
};

const overlayStart = (): number => durations ? performance.now() : -1;

const overlayEnd = (name: string, start: number): void => {
  if (durations && start >= 0) durations[name] = (durations[name] ?? 0) + performance.now() - start;
};

const overlayTimes = (): Record<string, number> => durations ?? {};

const clearOverlayTimes = (): void => {
  if (durations) for (const name in durations) durations[name] = 0;
};

const performanceOverlays = { observe: observeOverlays, start: overlayStart, end: overlayEnd, times: overlayTimes, clear: clearOverlayTimes };

export { performanceOverlays };
