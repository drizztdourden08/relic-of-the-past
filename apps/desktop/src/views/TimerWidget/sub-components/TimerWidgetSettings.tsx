/* @layer renderer-widgets @kind component */
import { useT, useWidgetPref } from '@drizztdourden08/brock-react';
import { ControlMenuRow } from '@drizztdourden08/tessera/composites';
import { NumberInput, SegmentedControl, Toggle } from '@drizztdourden08/tessera/primitives';
import {
  giveUpHint, LARGE_CLOCK_DEFAULT, LARGE_CLOCK_PREF, largeClockOptions, SHOW_CODE_PREF, SPLIT_ROWS_DEFAULT, SPLIT_ROWS_MAX,
  SPLIT_ROWS_PREF, TIMER_PREF_KEY,
} from '../TimerWidget.constants';
import { useRunStore } from '@app/stores/run-store';
import type { LargeClock } from '../TimerWidget.type';
import { EditSplitsButton } from './EditSplitsButton';
import { GiveUpButton } from './GiveUpButton';

const TimerWidgetSettings = () => {
  const t = useT();
  const [large, setLarge] = useWidgetPref<LargeClock>(TIMER_PREF_KEY, LARGE_CLOCK_PREF, LARGE_CLOCK_DEFAULT);
  const [showCode, setShowCode] = useWidgetPref<boolean>(TIMER_PREF_KEY, SHOW_CODE_PREF, true);
  const [splitRows, setSplitRows] = useWidgetPref<number>(TIMER_PREF_KEY, SPLIT_ROWS_PREF, SPLIT_ROWS_DEFAULT);

  const isRace = useRunStore((s) => s.run?.setup.race !== undefined);
  return (
    <>
      <ControlMenuRow label={t('widgets:timer.settings.large.label')}>
        <SegmentedControl<LargeClock> value={large} options={largeClockOptions(t)} onChange={setLarge} />
      </ControlMenuRow>
      <ControlMenuRow label={t('widgets:timer.settings.rows.label')}>
        <NumberInput value={splitRows} min={0} max={SPLIT_ROWS_MAX} step={1} onChange={setSplitRows} />
      </ControlMenuRow>
      <ControlMenuRow label={t('widgets:timer.settings.splits.label')}>
        <EditSplitsButton />
      </ControlMenuRow>
      <ControlMenuRow label={t('widgets:timer.settings.code.label')}>
        <Toggle checked={showCode} onChange={setShowCode} />
      </ControlMenuRow>
      <ControlMenuRow label={isRace ? t('race:title') : t('widgets:timer.settings.giveUp.label')} hint={isRace ? undefined : giveUpHint(t)}>
        <GiveUpButton />
      </ControlMenuRow>
    </>
  );
};

export { TimerWidgetSettings };
