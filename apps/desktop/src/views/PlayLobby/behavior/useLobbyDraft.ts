/* @layer renderer-components @kind hook */
import { useState } from 'react';
import type { LobbyDoors, LobbyDraft } from '../PlayLobby.type';
import { lastLobby } from './last-lobby';

const useLobbyDraft = ({ onOpen, onJoin }: LobbyDoors) => {
  const [draft, setDraft] = useState<LobbyDraft>(() => ({ ...lastLobby.read(), way: 'open', code: '', password: '' }));
  const { way, server, name, code, password } = draft;
  const isReady = [server, name, ...(way === 'join' ? [code] : [])].every((text) => text.trim() !== '');

  const go = (): void => {
    const who = { server: server.trim(), name: name.trim() };
    lastLobby.keep(who);
    if (way === 'join') onJoin({ ...who, code: code.trim().toUpperCase() });
    else onOpen({ ...who, password });
  };

  return { draft, change: (part: Partial<LobbyDraft>): void => setDraft((last) => ({ ...last, ...part })), isReady, go };
};

export { useLobbyDraft };
