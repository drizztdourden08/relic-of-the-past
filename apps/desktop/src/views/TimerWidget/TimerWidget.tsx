/* @layer renderer-widgets @kind component */
import { useT, useWidgetPref } from '@drizztdourden08/brock-react';
import { Box } from '@drizztdourden08/tessera/primitives';
import { useRunView } from './behavior/useRunView';
import { RunClocks } from './sub-components/RunClocks';
import { RunFooter } from './sub-components/RunFooter';
import { RunNotice } from './sub-components/RunNotice';
import { LARGE_CLOCK_DEFAULT, LARGE_CLOCK_PREF, SHOW_CODE_PREF, TIMER_PREF_KEY } from './TimerWidget.constants';
import type { LargeClock } from './TimerWidget.type';
import './TimerWidget.css';

const TimerWidgetContent = () => {
  const t = useT();
  const view = useRunView();
  const [large] = useWidgetPref<LargeClock>(TIMER_PREF_KEY, LARGE_CLOCK_PREF, LARGE_CLOCK_DEFAULT);
  const [showCode] = useWidgetPref<boolean>(TIMER_PREF_KEY, SHOW_CODE_PREF, true);

  if (view.status === 'off') return <RunNotice text={t('widgets:timer.off')} hint={t('widgets:timer.offHint')} />;
  if (view.status === 'none') return <RunNotice text={t('widgets:timer.none')} hint={t('widgets:timer.noneHint')} />;

  return (
    <Box className="timer-widget" data-status={view.status}>
      <RunClocks view={view} large={large} />
      <RunFooter view={view} showCode={showCode} />
    </Box>
  );
};

export { TimerWidgetContent };
