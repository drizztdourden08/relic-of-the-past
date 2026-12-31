/* @layer renderer-app @kind logic */
import { loadRoomGreeting } from '@app/storage/profile-data-store';
import { GREETING_KEYS } from './room-seed.constants';
import type { KeptGreeting, RoomAddress } from './room-seed.type';
import { isSameRoom } from './same-room';

const isGreeting = (value: unknown): value is KeptGreeting =>
  typeof value === 'object' && value !== null && GREETING_KEYS.every((key) => typeof (value as Record<string, unknown>)[key] === 'string');

const loadGreeting = async (profileId: string, address: RoomAddress): Promise<KeptGreeting | null> => {
  const kept = await loadRoomGreeting(profileId);
  return isGreeting(kept) && isSameRoom(kept, address) ? kept : null;
};

export { loadGreeting };
