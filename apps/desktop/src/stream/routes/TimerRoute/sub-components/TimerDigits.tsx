/* @layer renderer-app @kind component */
import { useT } from '@drizztdourden08/brock-react';
import { Text } from '@drizztdourden08/tessera/primitives';
import { ValueBox } from '@app/primitives/ValueBox';
import { useRunTimes } from '../../../behavior/useRunTimes';
import { DIGITS_VARIABLE, FEWEST_DIGITS } from '../TimerRoute.constants';
import type { TimerDigitsProps } from '../TimerRoute.type';

const TimerDigits = ({ timer, clock }: TimerDigitsProps) => {
  const t = useT();
  const { real, game } = useRunTimes(timer);
  const large = clock === 'real' ? real : game;
  const small = clock === 'real' ? t('widgets:timer.gameTime', { time: game }) : t('widgets:timer.realTime', { time: real });

  return (
    <>
      <ValueBox className="stream-timer__clock" values={{ [DIGITS_VARIABLE]: Math.max(FEWEST_DIGITS, large.length) }}>
        <Text role="timer" className="stream-timer__digits" mono numeric>{large}</Text>
      </ValueBox>
      <Text className="stream-timer__small" mono numeric>{small}</Text>
    </>
  );
};

export { TimerDigits };
