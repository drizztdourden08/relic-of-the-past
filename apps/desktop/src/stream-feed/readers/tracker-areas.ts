/* @layer renderer-lib @kind logic */
import type { TrackerArea } from '@rotp/stream-views';
import { rotpGroupOf } from '@app/randomizer/rotp-randomizer/rotp-tracker/rotp-tracker-group-of';
import { AREA_GROUPING } from '../stream-feed.constants';
import type { CountedArea } from '../stream-feed.type';

const rankOf = ({ taken, total }: CountedArea): number => {
  if (taken === total) return 2;
  return taken > 0 ? 0 : 1;
};

const byInterest = (a: CountedArea, b: CountedArea): number =>
  rankOf(a) - rankOf(b) || b.latest - a.latest || a.name.localeCompare(b.name);

const trackerAreas = (locations: readonly string[], taken: readonly string[]): TrackerArea[] => {
  const order = new Map(taken.map((key, index) => [key, index]));
  const areas = new Map<string, CountedArea>();
  locations.forEach((location) => {
    const name = rotpGroupOf(location, AREA_GROUPING);
    const area = areas.get(name) ?? { name, taken: 0, total: 0, latest: -1 };
    const found = order.get(location);
    area.total += 1;
    area.taken += found === undefined ? 0 : 1;
    area.latest = Math.max(area.latest, found ?? -1);
    areas.set(name, area);
  });
  return [...areas.values()].sort(byInterest).map(({ name, taken: done, total }) => ({ name, taken: done, total }));
};

export { trackerAreas };
