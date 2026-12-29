/* @layer renderer-components @kind component */
import { useT } from '@drizztdourden08/brock-react';
import { Button, ButtonRow } from '@drizztdourden08/tessera/primitives';
import type { LobbyPartProps } from '../RaceLobby.type';

const OwnTools = ({ state, session }: LobbyPartProps) => {
  const t = useT();
  const { members, memberId, phase, setupCheck } = state;
  const isReady = members.find(({ id }) => id === memberId)?.ready === true;
  return (
    <ButtonRow>
      {phase === 'open' && (
        <Button variant={isReady ? 'secondary' : 'primary'} disabled={setupCheck.status !== 'ok'} onClick={() => { session.setReady(!isReady); }}>
          {t(isReady ? 'race-lobby:action.not-ready' : 'race-lobby:action.ready')}
        </Button>
      )}
      <Button variant="secondary" onClick={session.leave}>{t('race-lobby:action.leave')}</Button>
    </ButtonRow>
  );
};

export { OwnTools };
