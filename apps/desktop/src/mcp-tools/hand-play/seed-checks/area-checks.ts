/* @layer renderer-app @kind logic */
import type { AreaChecks, SeedCheck } from './seed-checks.type';

const areaChecks = (checks: readonly SeedCheck[], shows: (check: SeedCheck) => boolean): AreaChecks[] => {
  const areas = new Map<string, SeedCheck[]>();
  for (const check of checks) areas.set(check.area, [...(areas.get(check.area) ?? []), check]);
  return [...areas]
    .map(([area, all]) => ({
      area,
      opened: all.filter(({ state }) => state === 'opened').length,
      total: all.length,
      checks: all.filter(shows).map(({ area: _area, ...check }) => check),
    }))
    .filter(({ checks: shown }) => shown.length > 0);
};

export { areaChecks };
