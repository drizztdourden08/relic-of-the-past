/* @layer renderer-app @kind logic */
import { DEFAULT_SLOT_NAME } from '@rotp/randomizer';
import type { RoomAddress } from './room-seed.type';

const roomAddressOf = (randomizer: Pick<NonNullable<Profile['randomizer']>, 'serverUrl' | 'slotName'>): RoomAddress => ({
  serverUrl: randomizer.serverUrl ?? '',
  slotName: randomizer.slotName ?? DEFAULT_SLOT_NAME,
});

export { roomAddressOf };
