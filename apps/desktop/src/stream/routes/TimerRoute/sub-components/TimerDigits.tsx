/* @layer renderer-app @kind component */
import type { CSSProperties } from 'react';
import { useT } from '@drizztdourden08/brock-react';
import { Text } from '@drizztdourden08/tessera/primitives';
import { useRunTimes } from '../../../behavior/useRunTimes';
import { DIGITS_VARIABLE, FEWEST_DIGITS } from '../TimerRoute.constants';
import type { TimerDigitsProps } from '../TimerRoute.type';

const TimerDigits = ({ timer, clock }: TimerDigitsProps) => {
  const t = useT();
  const { real, game } = useRunTimes(timer);
  const large = clock === 'real' ? real : game;
  const small = clock === 'real' ? t('widgets:timer.gameTime', { time: game }) : t('widgets:timer.realTime', { time: real });
  const style = { [DIGITS_VARIABLE]: Math.max(FEWEST_DIGITS, large.length) } as CSSProperties;

  return (
    <>
      <Text role="timer" className="stream-timer__digits" style={style} mono numeric>{large}</Text>
      <Text className="stream-timer__small" mono numeric>{small}</Text>
    </>
  );
};

export { TimerDigits };
