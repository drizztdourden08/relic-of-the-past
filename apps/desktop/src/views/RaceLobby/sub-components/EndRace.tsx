/* @layer renderer-components @kind component */
import { useT } from '@drizztdourden08/brock-react';
import { AskButton } from '@app/compounds/AskButton';
import type { EndRaceProps } from '../RaceLobby.type';

const EndRace = ({ onEnd }: EndRaceProps) => {
  const t = useT();
  const label = t('race-lobby:action.end');
  return <AskButton label={label} title={label} message={t('race-lobby:action.end.message')} onConfirm={onEnd} />;
};

export { EndRace };
