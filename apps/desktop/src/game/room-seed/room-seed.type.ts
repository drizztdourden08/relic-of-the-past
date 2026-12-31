/* @layer renderer-app @kind types */
import type { Text } from '@drizztdourden08/brock-core/i18n';
import type { ApRoomInfoPacket, CacheSplit } from '@drizztdourden08/brock-randomizer/archipelago';

type RoomGames = CacheSplit['cached'];

interface RoomAddress {
  serverUrl: string;
  slotName: string;
}

interface KeptGreeting extends RoomAddress {
  roomInfo: string;
  names: string;
  connected: string;
  scouts: string;
}

type RoomAnswer = { kind: 'welcome' } | { kind: 'silent' } | { kind: 'refused'; why: Text };

interface HeardGreeting {
  lines: Partial<Pick<KeptGreeting, 'roomInfo' | 'connected' | 'scouts'>>;
  room: ApRoomInfoPacket | null;
  games: RoomGames;
  locations: number;
}

export type { HeardGreeting, KeptGreeting, RoomAddress, RoomAnswer, RoomGames };
