/* @layer renderer-components @kind component */
import { useT } from '@drizztdourden08/brock-react';
import { Button, ButtonRow, Stack } from '@drizztdourden08/tessera/primitives';
import { isHostedRace } from '@rotp/race-lobby';
import type { HostToolsProps } from '../RaceLobby.type';
import { EndRace } from './EndRace';
import { StartAt } from './StartAt';

const HostTools = ({ state, session, choices }: HostToolsProps) => {
  const t = useT();
  const { phase, lateJoin } = state;
  const { host } = session;
  const { countdownMs, visibility } = choices;
  const isRacing = phase === 'running';
  const takesLate = phase !== 'finished' && !isHostedRace(state);
  if (phase === 'generating' || phase === 'failed') return null;

  return (
    <Stack gap="md">
      <ButtonRow>
        {phase === 'open' && <Button variant="primary" onClick={() => { host.begin({ countdownMs, visibility }); }}>{t('race-lobby:action.start')}</Button>}
        {phase === 'countdown' && <Button variant="secondary" onClick={() => { host.cancel(); }}>{t('race-lobby:action.cancel')}</Button>}
        {takesLate && <Button variant="secondary" onClick={() => { host.allowLate(!lateJoin); }}>{t(lateJoin ? 'race-lobby:action.close-late' : 'race-lobby:action.open-late')}</Button>}
        {isRacing && <EndRace onEnd={() => { host.end(); }} />}
      </ButtonRow>
      {phase === 'open' && <StartAt onStart={(wait) => { host.begin({ countdownMs: wait, visibility }); }} />}
    </Stack>
  );
};

export { HostTools };
