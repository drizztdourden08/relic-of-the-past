/* @layer renderer-widgets @kind component */
import { useT } from '@drizztdourden08/brock-react';
import { Box, Text } from '@drizztdourden08/tessera/primitives';
import { formatRunTime } from '@rotp/run-record';
import type { RunClocksProps } from './RunClocks.type';

const RunClocks = ({ view, large }: RunClocksProps) => {
  const t = useT();
  const real = formatRunTime(view.realMs);
  const game = formatRunTime(view.gameMs);
  const realIsLarge = large === 'real';

  return (
    <Box className="timer-widget__clocks">
      <Text variant="overline" tone="faint">{realIsLarge ? t('widgets:timer.real') : t('widgets:timer.game')}</Text>
      <Text role="timer" className="timer-widget__digits" mono numeric>{realIsLarge ? real : game}</Text>
      <Text variant="caption" mono numeric>
        {realIsLarge ? t('widgets:timer.gameTime', { time: game }) : t('widgets:timer.realTime', { time: real })}
      </Text>
    </Box>
  );
};

export { RunClocks };
