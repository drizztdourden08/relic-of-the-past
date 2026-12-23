/* @layer bridge-wasm @kind logic */
import { all } from '@rotp/game-data';
import type { CheckId } from '@rotp/game-data';
import { checkIdOfLocation } from '@rotp/randomizer';
import { normalPlacement } from '../../tracker/normal-placement-ref';
import type { PlayedCheck, SphereOrder } from './preset.type';

const build = (): SphereOrder => {
  const byId = new Map(all('check').map((check) => [check.id, check]));
  const played: PlayedCheck[] = [];
  const sphereOf = new Map<CheckId, number>();
  for (const { index, locations } of normalPlacement().spheres) {
    for (const key of locations) {
      const id = checkIdOfLocation(key);
      const check = id === undefined ? undefined : byId.get(id);
      if (check === undefined || sphereOf.has(check.id)) continue;
      sphereOf.set(check.id, index);
      played.push({ sphere: index, check });
    }
  }
  return { played, sphereOf };
};

let built: SphereOrder | null = null;

/** The checks of the normal game in the order its logic collects them, round by round. */
const sphereOrder = (): SphereOrder => {
  built ??= build();
  return built;
};

export { sphereOrder };
