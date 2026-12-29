/* @layer renderer-stores @kind types */
import type { Text } from '@drizztdourden08/brock-core/i18n';

interface PlayLobbyStore {
  play: 'seek' | 'together' | null;
  status: 'off' | 'connecting' | 'joined' | 'reconnecting';
  server: string;
  code: string;
  isHost: boolean;
  players: readonly string[];
  failure: Text | null;
}

export type { PlayLobbyStore };
