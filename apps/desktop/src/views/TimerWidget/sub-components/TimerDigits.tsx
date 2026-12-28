/* @layer renderer-widgets @kind component */
import { Text } from '@drizztdourden08/tessera/primitives';
import { useTimerReading } from '../behavior/useTimerReading';

const TimerDigits = () => {
  const reading = useTimerReading();
  return <Text role="timer" className="timer-widget__digits" mono numeric>{reading}</Text>;
};

export { TimerDigits };
