/* @layer bridge-wasm @kind logic */
import { getProfileId } from '@rotp/game-core';
import { saveRoomRecord } from '@app/randomizer-placement-io';
import { log } from '../../../log-bus';
import { roomRecordState } from './room-record-state';

const writeRoomRecord = (): void => {
  const { placement, checked, gifts } = roomRecordState;
  const profileId = getProfileId();
  if (placement === null || !profileId) return;
  saveRoomRecord(profileId, { placement, checked: [...checked], gifts })
    .catch((error: unknown) => log.randomizer(`Room record not written: ${String(error)}`, 'warn'));
};

export { writeRoomRecord };
