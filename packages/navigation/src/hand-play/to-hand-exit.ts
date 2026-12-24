/* @layer bridge-wasm @kind logic */
import type { ScreenCrossing } from '@rotp/game-core';
import { doorOf } from './door-of';
import { exitPlace } from './exit-place';
import { DOOR_NEEDS } from './hand-play.constants';
import type { HandExit } from './hand-play.type';
import { handTarget } from './hand-target';
import { isShutDoor } from './is-shut-door';
import { placeState } from './place-state';
import { standFields } from './stand-fields';
import { tilePixel } from './tile-pixel';
import type { ExitPass } from './to-hand-exit.type';

const toHandExit = (crossing: ScreenCrossing, pass: ExitPass): HandExit => {
  const door = doorOf(crossing, pass.doors);
  const place = exitPlace(crossing, door, pass);
  const { tile, walk, stand } = place;
  const doorNeeds = door && isShutDoor(crossing, door) ? DOOR_NEEDS[door.kind] : [];
  return {
    id: crossing.id,
    kind: crossing.kind,
    origin: crossing.origin,
    side: crossing.side ?? null,
    walk,
    label: crossing.label,
    tile,
    position: tilePixel(pass.origin, tile),
    ...standFields(pass.origin, stand),
    target: handTarget(crossing.target),
    state: placeState(crossing, door, place, pass),
    requirements: [...crossing.requirements, ...doorNeeds],
    sameRoom: crossing.isIntraRoom === true,
  };
};

export { toHandExit };
