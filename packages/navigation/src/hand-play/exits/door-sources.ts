/* @layer bridge-wasm @kind logic */
import { roomTarget } from '../../crossings/resolve-target';
import type { SimDoor } from '../../simulation/types/interactable.type';
import { doorOpener } from '../room/door-opener';
import type { RoomFacts } from '../room/room.type';
import { FROM_BEYOND } from '../room/room-tags.constants';
import { ADDED_ROOMS_FROM, ADDED_WARP_DOOR_TYPE } from './beyond-door.constants';
import { beyondDoor } from './beyond-door';
import { doorFront } from './door-front';
import { doorFronts } from './door-fronts';
import { doorKey } from './door-key';
import { doorSet } from './door-set';
import { doorWay } from './door-way';
import { CRACKED_DOOR_TYPE, EXIT_DOOR_TYPES, WARP_DOOR_TYPE } from './exits.constants';
import type { ExitPass, ExitSource } from './exits.type';
import { handTarget } from './hand-target';
import { isDoorShut } from './is-door-shut';
import { isShelved } from './is-shelved';
import { wayApproach } from './way-approach';

const labelOf = ({ cellLock, kind, nativeType }: SimDoor, side: string): string => {
  if (cellLock) return 'big-key cell lock';
  return `${nativeType === CRACKED_DOOR_TYPE ? 'bombable' : kind} door ${side}`;
};

const openerOf = (door: SimDoor, room: RoomFacts | null, hasShelf: boolean): string | null =>
  (hasShelf ? FROM_BEYOND : doorOpener(door, room));

const doorSource = (door: SimDoor, { ground, room, here }: ExitPass): ExitSource => {
  const { side, tile, walk } = doorFront(door);
  const beyond = beyondDoor(door);
  const hasShelf = isShelved(tile, { ground, room });
  const isShut = hasShelf || isDoorShut(ground.field, door);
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
    opens: isShut ? openerOf(door, room, hasShelf) : null,
    approach: () => (hasShelf ? null : wayApproach(ground, doorWay(door, beyond === null))),
  };
};

const leadsOut = ({ nativeType, roomId }: SimDoor): boolean =>
  EXIT_DOOR_TYPES.includes(nativeType ?? 0) && !(roomId >= ADDED_ROOMS_FROM && nativeType === ADDED_WARP_DOOR_TYPE);

const doorSources = (pass: ExitPass): ExitSource[] => {
  const ways = new Set(pass.doors
    .filter(leadsOut)
    .map(doorKey));
  return doorSet(pass.doors.filter((door) => !ways.has(doorKey(door)) && door.nativeType !== WARP_DOOR_TYPE))
    .map((door) => doorSource(door, pass));
};

export { doorSources };
