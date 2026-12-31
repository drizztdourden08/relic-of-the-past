/* @layer bridge-wasm @kind logic */
import { nightShare } from '../../shadow-casting/day-cycle';
import type { CoreWeather } from '../core-weather';
import { FIRST_SCENE_STEP, GATHER_PER_MS, GENTLE_GATHER, GROVE_AREA, GROVE_RIGHT, NO_GROVE, RELIC_PER_MS, SPREAD_PER_MS } from './grove.constants';
import type { GroveNow, GroveStep } from './grove.type';

const nextGrove = (before: GroveNow, { area, link, pedestal, colors }: CoreWeather, { passed, isGentle, hour }: GroveStep): GroveNow => {
  if (area !== GROVE_AREA || link[0] >= GROVE_RIGHT) return NO_GROVE;
  const full = isGentle ? GENTLE_GATHER : 1, most = pedestal.step < FIRST_SCENE_STEP ? 0 : full;
  const gather = before.gather < most ? Math.min(most, before.gather + passed * GATHER_PER_MS) : Math.max(most, before.gather - passed * SPREAD_PER_MS);
  const relic = pedestal.step > 0 ? 1 : Math.max(0, before.relic - passed * RELIC_PER_MS);
  const star = isGentle ? 1 : 2;
  return { grove: 1, gather, relic, gleam: pedestal.hasSword ? star : 0, night: hour === null ? 0 : nightShare(hour), colors };
};

export { nextGrove };
