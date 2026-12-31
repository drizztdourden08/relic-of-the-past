/* @layer renderer-lib @kind logic */
import type { ItemKey, LocationKey } from '@rotp/randomizer';
import { loadRoomState } from '../storage/profile-data-store';
import type { PlacementFile } from './placement-file.type';
import { placementOfFile } from './placement-of-file';
import type { RoomRecord } from './room-record.type';

const loadRoomRecord = async (profileId: string): Promise<RoomRecord | null> => {
  const raw = (await loadRoomState(profileId)) as { placement?: PlacementFile; checked?: unknown; gifts?: unknown } | null;
  if (raw?.placement === undefined) return null;
  const placement = placementOfFile(raw.placement);
  const checked = Array.isArray(raw.checked) ? raw.checked as LocationKey[] : [];
  const gifts = Array.isArray(raw.gifts) ? raw.gifts as ItemKey[] : [];
  return placement === null ? null : { placement, checked, gifts };
};

export { loadRoomRecord };
