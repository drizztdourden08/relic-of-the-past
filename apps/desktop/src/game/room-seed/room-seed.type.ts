/* @layer renderer-app @kind types */
import type { Text } from '@drizztdourden08/brock-core/i18n';

interface RoomAddress {
  serverUrl: string;
  slotName: string;
}

interface KeptGreeting extends RoomAddress {
  roomInfo: string;
  connected: string;
  scouts: string;
}

type RoomAnswer = { kind: 'welcome' } | { kind: 'silent' } | { kind: 'refused'; why: Text };

type GreetingLines = Partial<Pick<KeptGreeting, 'roomInfo' | 'connected' | 'scouts'>>;

interface HeardGreeting {
  lines: GreetingLines;
  locations: number;
}

export type { GreetingLines, HeardGreeting, KeptGreeting, RoomAddress, RoomAnswer };
