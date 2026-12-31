/* @layer renderer-app @kind logic */
import { loadRoomGreeting } from '@app/storage/profile-data-store';
import type { KeptGreeting, RoomAddress } from './room-seed.type';
import { isSameRoom } from './same-room';

const LINES = ['serverUrl', 'slotName', 'roomInfo', 'connected', 'scouts'] as const;

const isGreeting = (value: unknown): value is KeptGreeting =>
  typeof value === 'object' && value !== null && LINES.every((key) => typeof (value as Record<string, unknown>)[key] === 'string');

const loadGreeting = async (profileId: string, address: RoomAddress): Promise<KeptGreeting | null> => {
  const kept = await loadRoomGreeting(profileId);
  return isGreeting(kept) && isSameRoom(kept, address) ? kept : null;
};

export { loadGreeting };
