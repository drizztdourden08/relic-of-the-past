/* @layer renderer-widgets @kind component */
import { useT } from '@drizztdourden08/brock-react';
import { Box, Button, ButtonRow } from '@drizztdourden08/tessera/primitives';
import { useTimerStore } from '@app/stores/timer-store';
import { TimerDigits } from './sub-components/TimerDigits';
import './TimerWidget.css';

const TimerWidgetContent = () => {
  const t = useT();
  const running = useTimerStore((s) => s.startedAt !== null);
  const { start, stop, reset } = useTimerStore.getState();

  return (
    <Box className="timer-widget" data-running={running}>
      <TimerDigits />
      <ButtonRow align="center">
        <Button size="sm" variant={running ? 'secondary' : 'primary'} onClick={running ? stop : start}>
          {running ? t('widgets:timer.stop') : t('widgets:timer.start')}
        </Button>
        <Button size="sm" variant="ghost" onClick={reset}>{t('widgets:timer.reset')}</Button>
      </ButtonRow>
    </Box>
  );
};

export { TimerWidgetContent };
