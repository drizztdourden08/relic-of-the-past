/* @layer bridge-wasm @kind logic */
import type { SimDoor } from '../simulation/types/interactable.type';
import { doorFront } from './door-front';
import type { ExitPlace } from './exit-place.type';
import { DOOR_BACKS, FIRM_TESTS } from './hand-play.constants';
import { standSpot } from './stand-spot';
import type { ExitPass } from './to-hand-exit.type';

const doorPlace = (door: SimDoor, { reachable, distances, standTests }: ExitPass): ExitPlace => {
  const { tile, walk } = doorFront(door);
  const stand = standSpot({
    reachable, distances, standTests: standTests.slice(0, FIRM_TESTS), backs: DOOR_BACKS, tile, walk,
  });
  return { tile, walk, stand };
};

export { doorPlace };
