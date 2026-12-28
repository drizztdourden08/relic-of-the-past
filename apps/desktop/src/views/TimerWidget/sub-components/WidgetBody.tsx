/* @layer renderer-widgets @kind component */
import { useSettings, useT, useWidgetPref } from '@drizztdourden08/brock-react';
import { Box } from '@drizztdourden08/tessera/primitives';
import type { AppSettings } from '@app/settings.type';
import { useRunView } from '../behavior/useRunView';
import {
  LARGE_CLOCK_DEFAULT, LARGE_CLOCK_PREF, SHOW_CODE_PREF, SPLIT_ROWS_DEFAULT, SPLIT_ROWS_PREF, TIMER_PREF_KEY,
} from '../TimerWidget.constants';
import type { LargeClock } from '../TimerWidget.type';
import { RunActions } from './RunActions';
import { RunClocks } from './RunClocks';
import { RunFooter } from './RunFooter';
import { RunNotice } from './RunNotice';
import { RunSplits } from './RunSplits';

const WidgetBody = () => {
  const t = useT();
  const { settings } = useSettings<AppSettings>();
  const view = useRunView();
  const [large] = useWidgetPref<LargeClock>(TIMER_PREF_KEY, LARGE_CLOCK_PREF, LARGE_CLOCK_DEFAULT);
  const [showCode] = useWidgetPref<boolean>(TIMER_PREF_KEY, SHOW_CODE_PREF, true);
  const [splitRows] = useWidgetPref<number>(TIMER_PREF_KEY, SPLIT_ROWS_PREF, SPLIT_ROWS_DEFAULT);

  if (!settings.runTimerEnabled) return <RunNotice text={t('widgets:timer.off')} hint={t('widgets:timer.offHint')} />;
  if (view.status === 'off' || view.status === 'none') return <RunNotice text={t('widgets:timer.none')} hint={t('widgets:timer.noneHint')} />;

  return (
    <Box className="timer-widget" data-status={view.status}>
      <RunClocks view={view} large={large} />
      <RunSplits rows={view.rows} large={large} count={splitRows} />
      <RunFooter view={view} showCode={showCode} />
      <RunActions />
    </Box>
  );
};

export { WidgetBody };
