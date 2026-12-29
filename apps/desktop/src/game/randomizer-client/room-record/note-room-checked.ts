/* @layer bridge-wasm @kind logic */
import type { LocationKey } from '@rotp/randomizer';
import { roomRecordState } from './room-record-state';
import { writeRoomRecord } from './write-room-record';

const noteRoomChecked = (keys: readonly LocationKey[]): void => {
  for (const key of keys) roomRecordState.checked.add(key);
  writeRoomRecord();
};

export { noteRoomChecked };
