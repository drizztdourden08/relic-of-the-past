/* @layer renderer-components @kind hook */
import { useState } from 'react';
import { useT } from '@drizztdourden08/brock-react';
import { hideLobby } from '@app/game/hide-lobby';
import { lastLobby, lastRules } from '@app/hide-draft';
import type { LobbyDraft } from '../HideAndSeek.type';

const useLobbyDraft = () => {
  const t = useT();
  const [draft, setDraft] = useState<LobbyDraft>(() => ({ ...lastLobby.read(), way: 'open', code: '', password: '', rules: lastRules.read() }));
  const { way, server, name, code, password, rules } = draft;
  const isReady = [server, name, ...(way === 'join' ? [code] : [])].every((text) => text.trim() !== '');

  const go = (): void => {
    const who = { server: server.trim(), name: name.trim() };
    lastLobby.keep(who);
    if (way === 'join') {
      void hideLobby.join({ ...who, code: code.trim().toUpperCase() });
      return;
    }
    lastRules.keep(rules);
    void hideLobby.open({ ...who, password, rules, title: t('hide-and-seek:open.of', { name: who.name }) });
  };

  return { draft, change: (part: Partial<LobbyDraft>): void => setDraft((last) => ({ ...last, ...part })), isReady, go };
};

export { useLobbyDraft };
