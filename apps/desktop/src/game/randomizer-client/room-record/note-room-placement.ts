/* @layer bridge-wasm @kind logic */
import type { Placement } from '@rotp/randomizer';
import { roomRecordState } from './room-record-state';
import { writeRoomRecord } from './write-room-record';

const noteRoomPlacement = (placement: Placement): void => {
  roomRecordState.placement = placement;
  roomRecordState.checked = new Set();
  roomRecordState.gifts = [];
  writeRoomRecord();
};

export { noteRoomPlacement };
