/* @layer renderer-lib @kind logic */
import { PLACEMENT_SCHEMA } from '@rotp/randomizer';
import { saveRoomState } from '../storage/profile-data-store';
import type { RoomRecord } from './room-record.type';

const saveRoomRecord = (profileId: string, { placement, checked, gifts }: RoomRecord): Promise<void> =>
  saveRoomState(profileId, { placement: { schema: PLACEMENT_SCHEMA, ...placement }, checked, gifts });

export { saveRoomRecord };
