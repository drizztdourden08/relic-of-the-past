/* @layer bridge-wasm @kind logic */
import type { ItemKey } from '@rotp/randomizer';
import { roomRecordState } from './room-record-state';
import { writeRoomRecord } from './write-room-record';

const noteRoomGifts = (gifts: readonly ItemKey[]): void => {
  roomRecordState.gifts = gifts;
  writeRoomRecord();
};

export { noteRoomGifts };
