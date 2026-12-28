/* @layer bridge-wasm @kind logic */
import type { SimDoor } from '../../simulation/types/interactable.type';
import { BLAST_WALL_TYPE, CRACKED_DOOR_TYPE, CURTAIN_DOOR_TYPE, WATCHED_DOOR_TYPE } from '../exits/exits.constants';
import { facingDoor } from '../exits/facing-door';
import type { RoomFacts } from './room.type';
import { CURTAIN_OPENER, DOOR_OPENERS, DOOR_TAGS, LOCKS } from './room-tags.constants';
import { shutterOpener } from './shutter-opener';
import { watchedDoorText } from './watched-door-text';

const blastOpener = (facts: RoomFacts | null): string | null => {
  const [way] = (facts?.tags ?? []).flatMap((tag) => DOOR_TAGS[tag] ?? []);
  return way ?? DOOR_OPENERS.bombable ?? null;
};

const lockOpener = (door: SimDoor): string | null => {
  const { kind } = door;
  const key = DOOR_OPENERS[kind] ?? null;
  const other = LOCKS.includes(kind) ? facingDoor(door)?.kind : undefined;
  return other && other !== kind && LOCKS.includes(other)
    ? `${key} from this side; from the other side it takes ${DOOR_OPENERS[other]}`
    : key;
};

const doorOpener = (door: SimDoor, facts: RoomFacts | null): string | null => {
  const { kind, nativeType } = door;
  if (nativeType === CURTAIN_DOOR_TYPE) return CURTAIN_OPENER;
  if (nativeType === WATCHED_DOOR_TYPE) return watchedDoorText(door);
  if (nativeType === CRACKED_DOOR_TYPE) return DOOR_OPENERS.bombable ?? null;
  if (nativeType === BLAST_WALL_TYPE) return blastOpener(facts);
  if (kind !== 'shutter' && kind !== 'trap') return lockOpener(door);
  return facts ? shutterOpener(facts) : null;
};

export { doorOpener };
