/* @layer renderer-components @kind component */
import { useState } from 'react';
import { useT } from '@drizztdourden08/brock-react';
import { hideLobby } from '@app/game/hide-lobby';
import { HIDE_AND_SEEK_SCREEN, lastRules } from '@app/hide-draft';
import { PlayLobby } from '@app/views/PlayLobby';
import { RulesForm } from './RulesForm';

const LobbyStart = () => {
  const t = useT();
  const [rules, setRules] = useState(lastRules.read);
  return (
    <PlayLobby
      screen={HIDE_AND_SEEK_SCREEN}
      note={t('hide-and-seek:open.note')}
      onJoin={(who) => void hideLobby.join(who)}
      onOpen={(who) => {
        lastRules.keep(rules);
        void hideLobby.open({ ...who, rules, title: t('hide-and-seek:open.of', { name: who.name }) });
      }}
    >
      <RulesForm rules={rules} onChange={setRules} />
    </PlayLobby>
  );
};

export { LobbyStart };
