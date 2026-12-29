/* @layer renderer-components @kind types */
import type { Text } from '@drizztdourden08/brock-core/i18n';
import type { LobbyChoices, RaceLobbyState, RaceSession } from '@rotp/race-lobby';

interface LobbyPartProps {
  state: RaceLobbyState;
  session: RaceSession;
}

interface HostToolsProps extends LobbyPartProps {
  choices: LobbyChoices;
}

interface PlayersProps extends LobbyPartProps {
  onRemove: (member: string) => void;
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

interface LobbyNoteProps {
  state: RaceLobbyState | null;
  isPlaying: boolean;
  onAgain: () => void;
}

export type { EndRaceProps, HostToolsProps, LobbyMessage, LobbyNoteProps, LobbyPartProps, PlayersProps, RemovePlayerProps };
