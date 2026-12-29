/* @layer renderer-components @kind types */
import type { ReactNode } from 'react';

interface LobbyWho {
  server: string;
  name: string;
}

interface LobbyDraft extends LobbyWho {
  way: 'open' | 'join';
  code: string;
  password: string;
}

interface LobbyFieldsProps {
  draft: LobbyDraft;
  onChange: (part: Partial<LobbyDraft>) => void;
}

interface LobbyDoors {
  onOpen: (who: LobbyWho & { password: string }) => void;
  onJoin: (who: LobbyWho & { code: string }) => void;
}

interface LobbyFormProps extends LobbyDoors {
  screen: string;
  note: string;
  children?: ReactNode;
}

interface LobbyHeadProps {
  onLeave: () => void;
}

interface GameFirstProps {
  screen: string;
}

export type { GameFirstProps, LobbyDoors, LobbyDraft, LobbyFieldsProps, LobbyFormProps, LobbyHeadProps, LobbyWho };
