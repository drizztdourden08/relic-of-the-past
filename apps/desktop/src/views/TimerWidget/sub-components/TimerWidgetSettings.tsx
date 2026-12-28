/* @layer renderer-widgets @kind component */
import { useT, useWidgetPref } from '@drizztdourden08/brock-react';
import { ControlMenuRow } from '@drizztdourden08/tessera/composites';
import { SegmentedControl, Toggle } from '@drizztdourden08/tessera/primitives';
import {
  giveUpHint, LARGE_CLOCK_DEFAULT, LARGE_CLOCK_PREF, largeClockOptions, SHOW_CODE_PREF, TIMER_PREF_KEY,
} from '../TimerWidget.constants';
import type { LargeClock } from '../TimerWidget.type';
import { GiveUpButton } from './GiveUpButton';

const TimerWidgetSettings = () => {
  const t = useT();
  const [large, setLarge] = useWidgetPref<LargeClock>(TIMER_PREF_KEY, LARGE_CLOCK_PREF, LARGE_CLOCK_DEFAULT);
  const [showCode, setShowCode] = useWidgetPref<boolean>(TIMER_PREF_KEY, SHOW_CODE_PREF, true);

  return (
    <>
      <ControlMenuRow label={t('widgets:timer.settings.large.label')}>
        <SegmentedControl<LargeClock> value={large} options={largeClockOptions(t)} onChange={setLarge} />
      </ControlMenuRow>
      <ControlMenuRow label={t('widgets:timer.settings.code.label')}>
        <Toggle checked={showCode} onChange={setShowCode} />
      </ControlMenuRow>
      <ControlMenuRow label={t('widgets:timer.settings.giveUp.label')} hint={giveUpHint(t)}>
        <GiveUpButton />
      </ControlMenuRow>
    </>
  );
};

export { TimerWidgetSettings };
