/* @layer bridge-wasm @kind logic */
import { wasmGetRoomTravelDestinationsFor } from '@rotp/game-core';
import { screenForRoomIndex } from '@rotp/game-data';
import { ROOM_EDGE_ADJ } from '../../simulator/room-doorways';
import type { SimDoor } from '../../simulation/types/interactable.type';
import { ADDED_ROOMS_FROM, ADDED_WARP_DOOR_TYPE, ROOM_BANK_MASK, ROOM_STEP, TRAVEL_SLOT } from './beyond-door.constants';
import { doorFront } from './door-front';
import { isOuterDoor } from './is-outer-door';

const isWarp = ({ nativeType }: SimDoor, side: string): boolean =>
  nativeType === ADDED_WARP_DOOR_TYPE && (side === 'west' || side === 'east');

const beyondDoor = (door: SimDoor): number | null => {
  if (!isOuterDoor(door)) return null;
  const { roomId } = door;
  const { side } = doorFront(door);
  if (roomId < ADDED_ROOMS_FROM) return ROOM_EDGE_ADJ[side](roomId);
  const beside = roomId + ROOM_STEP[side];
  if (!isWarp(door, side) && screenForRoomIndex(beside)) return beside;
  const named = wasmGetRoomTravelDestinationsFor(roomId)?.[TRAVEL_SLOT[side]] ?? 0;
  return named === 0 ? beside : (roomId & ROOM_BANK_MASK) | named;
};

export { beyondDoor };
