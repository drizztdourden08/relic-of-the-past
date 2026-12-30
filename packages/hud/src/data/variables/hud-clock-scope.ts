/* @layer shared-hud @kind logic */
const hudClockScope = (hour: number | null = null): Record<string, number> => ({
  day_clock: hour === null ? 0 : 1, day_hour: Math.floor(hour ?? 0),
});

export { hudClockScope };
