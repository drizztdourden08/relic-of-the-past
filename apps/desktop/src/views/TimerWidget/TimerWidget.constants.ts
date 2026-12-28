/* @layer renderer-widgets @kind constants */
import type { I18n } from '@drizztdourden08/brock-core/i18n';
import type { Hint, SegmentOption } from '@drizztdourden08/tessera/primitives';
import type { LargeClock } from './TimerWidget.type';

const TIMER_PREF_KEY = 'timer';
const LARGE_CLOCK_PREF = 'largeClock';
const LARGE_CLOCK_DEFAULT: LargeClock = 'real';
const SHOW_CODE_PREF = 'showCode';
const SPLIT_ROWS_PREF = 'splitRows';
const SPLIT_ROWS_DEFAULT = 5;
const SPLIT_ROWS_MAX = 20;
const RUN_VIEW_TICK_MS = 100;

const largeClockOptions = (t: I18n['t']): SegmentOption<LargeClock>[] => [
  { value: 'real', label: t('widgets:timer.real') },
  { value: 'game', label: t('widgets:timer.game') },
];

const giveUpHint = (t: I18n['t']): Hint => ({ label: t('widgets:timer.settings.giveUp.label'), description: t('widgets:timer.settings.giveUp.description') });

export {
  giveUpHint, LARGE_CLOCK_DEFAULT, LARGE_CLOCK_PREF, largeClockOptions, RUN_VIEW_TICK_MS, SHOW_CODE_PREF,
  SPLIT_ROWS_DEFAULT, SPLIT_ROWS_MAX, SPLIT_ROWS_PREF, TIMER_PREF_KEY,
};
