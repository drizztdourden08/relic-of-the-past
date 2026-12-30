/* @layer renderer-components @kind types */
import type { Text } from '@drizztdourden08/brock-core/i18n';
import type { LobbyChoices, RaceLobbyState, RaceSession } from '@rotp/race-lobby';

interface LobbyPartProps {
  state: RaceLobbyState;
  session: RaceSession;
}

interface HostedRoomProps {
  state: RaceLobbyState;
}

interface HostToolsProps extends LobbyPartProps {
  choices: LobbyChoices;
}

interface PlayersProps extends LobbyPartProps {
  onRemove: (member: string) => void;
}

interface StartAtProps {
  onStart: (countdownMs: number) => void;
}

interface EndRaceProps {
  onEnd: () => void;
}

interface RemovePlayerProps {
  member: string;
  onRemove: (member: string) => void;
}

interface LobbyMessage {
  tone: 'info' | 'warning';
  text: Text;
  canRetry: boolean;
}

interface LobbyNoteFacts {
  isPlaying: boolean;
  isFull: boolean;
}

interface LobbyNoteProps extends LobbyNoteFacts {
  state: RaceLobbyState | null;
  onAgain: () => void;
}

export type { EndRaceProps, HostedRoomProps, HostToolsProps, LobbyMessage, LobbyNoteFacts, LobbyNoteProps, LobbyPartProps, PlayersProps, RemovePlayerProps, StartAtProps };
