/* @layer bridge-wasm @kind logic */
import type { ScreenCrossing } from '@rotp/game-core';
import type { SimDoor } from '../simulation/types/interactable.type';
import { doorPlace } from './door-place';
import { entrancePlace } from './entrance-place';
import type { ExitPlace } from './exit-place.type';
import { exitWalk } from './exit-walk';
import {
  ENTRANCE_BACKS, ENTRANCE_ORIGIN, FIRM_ORIGINS, FIRM_TESTS, STAND_BACKS, TRIGGER_ORIGINS,
} from './hand-play.constants';
import { isLockedDoor } from './is-locked-door';
import { isOffDoor } from './is-off-door';
import { laneTile } from './lane-tile';
import { standSpot } from './stand-spot';
import type { ExitPass } from './to-hand-exit.type';

const exitPlace = (crossing: ScreenCrossing, door: SimDoor | undefined, pass: ExitPass): ExitPlace => {
  if (door && (isLockedDoor(door) || isOffDoor(crossing, door))) return doorPlace(door, pass);
  if (crossing.origin === ENTRANCE_ORIGIN) return entrancePlace(crossing.tile, pass);
  const { reachable, distances, standTests } = pass;
  const walk = exitWalk(crossing, reachable);
  const tile = laneTile(crossing, walk, pass);
  if (!tile) return { tile: crossing.tile, walk, stand: null };
  const stand = standSpot({
    reachable,
    distances,
    standTests: FIRM_ORIGINS.includes(crossing.origin) ? standTests.slice(0, FIRM_TESTS) : standTests,
    backs: TRIGGER_ORIGINS.includes(crossing.origin) ? ENTRANCE_BACKS : STAND_BACKS,
    tile,
    walk,
  });
  return { tile, walk, stand: stand ?? (door ? doorPlace(door, pass).stand : null) };
};

export { exitPlace };
