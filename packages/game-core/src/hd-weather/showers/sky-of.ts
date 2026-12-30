/* @layer bridge-wasm @kind logic */
import { ramp } from './ramp';
import { DRY_WAIT, GLOOM, POOLS, RAIN, WET } from './showers.constants';
import type { Shower, Sky } from './showers.type';

const skyOf = ({ start, end, level, dryMs, poolMs }: Shower, now: number): Sky => {
  const wetted = ramp(start + WET.from, start + WET.full, Math.min(now, end)), filled = ramp(start + POOLS.from, start + POOLS.full, Math.min(now, end));
  return {
    gloom: ramp(start - GLOOM.before, start + GLOOM.after, now) * (1 - ramp(end - GLOOM.clears, end + GLOOM.cleared, now)),
    rain: level * ramp(start, start + RAIN.grows, now) * (1 - ramp(end - RAIN.thins, end, now)),
    wet: wetted * (1 - ramp(end + dryMs * DRY_WAIT, end + dryMs, now)),
    pools: filled * (1 - ramp(end + poolMs * DRY_WAIT, end + poolMs, now)),
  };
};

export { skyOf };
