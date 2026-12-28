/* @layer bridge-wasm @kind logic */
import type { SimDoor } from '../../simulation/types/interactable.type';
import { CRACKED_DOOR_TYPE, CURTAIN_DOOR_TYPE } from '../exits/exits.constants';
import type { RoomFacts } from './room.type';
import { CURTAIN_OPENER, DOOR_OPENERS } from './room-tags.constants';
import { shutterOpener } from './shutter-opener';

const doorOpener = ({ kind, nativeType }: SimDoor, facts: RoomFacts | null): string | null => {
  if (nativeType === CURTAIN_DOOR_TYPE) return CURTAIN_OPENER;
  if (nativeType === CRACKED_DOOR_TYPE) return DOOR_OPENERS.bombable ?? null;
  if (kind === 'shutter' || kind === 'trap') return facts ? shutterOpener(facts) : null;
  return DOOR_OPENERS[kind] ?? null;
};

export { doorOpener };
