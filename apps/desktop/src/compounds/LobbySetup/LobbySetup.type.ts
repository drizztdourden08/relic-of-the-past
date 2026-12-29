/* @layer renderer-components @kind types */
import type { Message, Text } from '@drizztdourden08/brock-core/i18n';
import type { PatternValue } from '@drizztdourden08/tessera/composites';
import type { LobbyConnect, LobbyDraft, LobbyLocation } from '@app/hooks/randomizer/lobby-setup';

interface LobbyRow {
  id: string;
  name: string;
  address: string;
  ap?: string;
  supported: boolean;
  open: boolean;
  seats: string;
}

type LobbyLineState =
  | { kind: 'idle' }
  | { kind: 'checking' }
  | { kind: 'ok'; name: string; ap: string; approval: boolean; seats: readonly string[]; open?: { total: number; free: number } }
  | { kind: 'error'; text: Text };

interface LobbyAccess {
  refreshing: boolean;
  onRefresh: () => void;
  blocked: boolean;
  onAllow: () => void;
}

interface LobbySetupProps {
  value: LobbyDraft;
  onChange: (part: Partial<LobbyDraft>) => void;
  lobbies: readonly LobbyRow[];
  lobby: LobbyLineState;
  access?: LobbyAccess;
  disabled?: boolean;
  streamer?: boolean;
}

interface RefreshButtonProps {
  access: LobbyAccess;
  disabled: boolean;
}

interface NetworkWarningProps {
  onAllow: () => void;
}

interface LobbyRowsProps {
  lobbies: readonly LobbyRow[];
  picked: string | null;
  onPick: (lobby: LobbyRow) => void;
  disabled: boolean;
  streamer: boolean;
}

interface LobbyCodeFieldProps {
  value: PatternValue;
  onChange: (next: PatternValue) => void;
  error?: string;
  disabled: boolean;
}

interface ConnectionSectionProps {
  value: LobbyDraft;
  onChange: (part: Partial<LobbyDraft>) => void;
  lobbies: readonly LobbyRow[];
  lobby: LobbyLineState;
  access?: LobbyAccess;
  disabled: boolean;
  streamer: boolean;
}

interface ConnectModeProps {
  mode: LobbyConnect;
  location: LobbyLocation;
  onChange: (mode: LobbyConnect) => void;
  disabled: boolean;
}

interface RemoteAddressProps {
  value: PatternValue;
  onChange: (next: PatternValue) => void;
  disabled: boolean;
  streamer: boolean;
}

interface SeatFieldProps {
  seats: readonly string[];
  picked: string | null;
  onPick: (seat: string | null) => void;
  disabled: boolean;
  streamer: boolean;
}

interface LobbyLineProps {
  state: LobbyLineState;
  streamer: boolean;
}

type TextOf = (message: Message) => string;

export type {
  ConnectModeProps, ConnectionSectionProps, LobbyCodeFieldProps, LobbyLineProps, LobbyLineState, LobbyRow, LobbyRowsProps, LobbySetupProps,
  NetworkWarningProps, RefreshButtonProps, RemoteAddressProps, SeatFieldProps, TextOf,
};
