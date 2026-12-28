/* @layer bridge-wasm @kind logic */
import { roomTarget } from '../../crossings/resolve-target';
import { ROOM_EDGE_ADJ } from '../../simulator/room-doorways';
import type { SimDoor } from '../../simulation/types/interactable.type';
import { doorOpener } from '../room/door-opener';
import { doorFront } from './door-front';
import { doorFronts } from './door-fronts';
import { doorKey } from './door-key';
import { doorSet } from './door-set';
import { doorWay } from './door-way';
import { CRACKED_DOOR_TYPE, EXIT_DOOR_TYPES, WARP_DOOR_TYPE } from './exits.constants';
import type { ExitPass, ExitSource } from './exits.type';
import { handTarget } from './hand-target';
import { isDoorShut } from './is-door-shut';
import { isOuterDoor } from './is-outer-door';
import { wayApproach } from './way-approach';

const labelOf = ({ cellLock, kind, nativeType }: SimDoor, side: string): string => {
  if (cellLock) return 'big-key cell lock';
  return `${nativeType === CRACKED_DOOR_TYPE ? 'bombable' : kind} door ${side}`;
};

const doorSource = (door: SimDoor, { ground, room, here }: ExitPass): ExitSource => {
  const { side, tile, walk } = doorFront(door);
  const beyond = isOuterDoor(door) ? ROOM_EDGE_ADJ[side](door.roomId) : null;
  const isShut = isDoorShut(ground.field, door);
  const target = handTarget(roomTarget(beyond ?? door.roomId).target);
  return {
    id: `${door.cellLock ? 'cell' : 'door'}:${door.index}`,
    kind: 'door',
    origin: 'room-door',
    side,
    walk,
    label: labelOf(door, side),
    tile,
    target: beyond === null ? { ...target, ...here } : target,
    sameRoom: beyond === null,
    fronts: doorFronts(tile, walk),
    goals: [tile],
    door,
    isShut,
    opens: isShut ? doorOpener(door, room) : null,
    approach: () => wayApproach(ground, doorWay(door)),
  };
};

const doorSources = (pass: ExitPass): ExitSource[] => {
  const ways = new Set(pass.doors
    .filter(({ nativeType }) => EXIT_DOOR_TYPES.includes(nativeType ?? 0))
    .map(doorKey));
  return doorSet(pass.doors.filter((door) => !ways.has(doorKey(door)) && door.nativeType !== WARP_DOOR_TYPE))
    .map((door) => doorSource(door, pass));
};

export { doorSources };
