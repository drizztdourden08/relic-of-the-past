/* @layer shared-together @kind logic */
import { SHARE_GROUPS } from '../rules/share-presets.constants';
import { withNeededGroups } from '../rules/with-needed-groups';
import { LADDER_PLACE, MAX_ROOM_ID } from './room.constants';
import type { RoomRules } from './room.type';

const isObject = (value: unknown): value is Record<string, unknown> => typeof value === 'object' && value !== null;

const readRoomRules = (entry: unknown): RoomRules | null => {
  if (!isObject(entry) || !isObject(entry.rules)) return null;
  const { id, groups, progressive, hasSharedBottles } = entry.rules;
  if (typeof id !== 'string' || id.length === 0 || id.length > MAX_ROOM_ID || !Array.isArray(groups) || !Array.isArray(progressive)) return null;
  return {
    id,
    ...withNeededGroups({ groups: SHARE_GROUPS.filter((group) => groups.includes(group)), hasSharedBottles: hasSharedBottles === true }),
    progressive: Object.values(LADDER_PLACE).filter((place) => progressive.includes(place)),
  };
};

export { readRoomRules };
