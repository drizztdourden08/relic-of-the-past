/* @layer renderer-app @kind component */
import { Text } from '@drizztdourden08/tessera/primitives';
import { useClockReading } from '../behavior/useClockReading';
import type { TimerClockProps } from '../TimerRoute.type';

const TimerClock = ({ timer }: TimerClockProps) => {
  const reading = useClockReading(timer);
  return <Text role="timer" className="timer-widget__digits stream-timer__digits" mono numeric>{reading}</Text>;
};

export { TimerClock };
