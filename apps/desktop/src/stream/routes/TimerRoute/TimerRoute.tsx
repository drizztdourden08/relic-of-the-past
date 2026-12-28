/* @layer renderer-app @kind component */
import { Box, Text } from '@drizztdourden08/tessera/primitives';
import { formatTimer } from '@app/views/TimerWidget/behavior/format-timer';
import '@app/views/TimerWidget/TimerWidget.css';
import { useStreamStore } from '../../store/useStreamStore';
import type { RoutePageProps } from '../../stream.type';
import { TimerClock } from './sub-components/TimerClock';

const TimerRoute = ({ options }: RoutePageProps) => {
  const timer = useStreamStore((s) => s.slices.timer);
  if (!timer) return null;
  const rows = Number(options.rows);
  const splits = rows > 0 ? timer.splits.slice(-rows) : [];

  return (
    <Box className="timer-widget stream-timer" data-running={timer.running}>
      {splits.map(({ label, elapsedMs }) => (
        <Box key={label} className="stream-timer__row">
          <Text>{label}</Text>
          <Text mono numeric>{elapsedMs === null ? '-' : formatTimer(elapsedMs)}</Text>
        </Box>
      ))}
      {options.clock !== false && <TimerClock timer={timer} />}
    </Box>
  );
};

export { TimerRoute };
