/* @layer bridge-wasm @kind logic */
import { roomTarget } from '../crossings/resolve-target';
import { ROOM_EDGE_ADJ } from '../simulator/room-doorways';
import type { SimDoor } from '../simulation/types/interactable.type';
import { doorFront } from './door-front';
import { doorPlace } from './door-place';
import { DOOR_NEEDS, DOOR_STATES } from './hand-play.constants';
import type { HandExit, HandExitState } from './hand-play.type';
import { handTarget } from './hand-target';
import { isOuterDoor } from './is-outer-door';
import { standFields } from './stand-fields';
import { tilePixel } from './tile-pixel';
import type { ExitPass } from './to-hand-exit.type';

const doorState = ({ opened, kind }: SimDoor, canPass: boolean): HandExitState => {
  if (!opened) return DOOR_STATES[kind];
  return canPass ? 'open' : 'blocked';
};

const doorExit = (door: SimDoor, pass: ExitPass): HandExit => {
  const { side } = doorFront(door);
  const { tile, walk, stand } = doorPlace(door, pass);
  const beyond = isOuterDoor(door) ? ROOM_EDGE_ADJ[side](door.roomId) : null;
  return {
    id: `${door.cellLock ? 'cell' : 'door'}:${door.index}`,
    kind: 'door',
    origin: 'room-door',
    side,
    walk,
    label: door.cellLock ? 'big-key cell lock' : `${door.kind} door ${side}`,
    tile,
    position: tilePixel(pass.origin, tile),
    ...standFields(pass.origin, stand),
    target: handTarget(roomTarget(beyond ?? door.roomId).target),
    state: doorState(door, beyond === null && stand !== null),
    requirements: door.opened ? [] : DOOR_NEEDS[door.kind],
    sameRoom: beyond === null,
  };
};

export { doorExit };
