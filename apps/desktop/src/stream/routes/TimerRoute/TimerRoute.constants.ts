/* @layer renderer-app @kind constants */
import type { MessageKey } from '@drizztdourden08/brock-core/i18n';
import type { RunViewStatus } from './TimerRoute.type';

const DIGITS_VARIABLE = '--stream-digits';

const ROWS_VARIABLE = '--stream-rows';

const FEWEST_DIGITS = 7;

const STATUS_KEYS: Partial<Record<RunViewStatus, MessageKey>> = {
  break: 'widgets:timer.card.heading.break',
  finished: 'widgets:timer.card.heading.finished',
  'given-up': 'widgets:timer.card.heading.given-up',
};

const TIMER_ROOM = { width: 260, clock: 82, row: 24 } as const;

export { DIGITS_VARIABLE, FEWEST_DIGITS, ROWS_VARIABLE, STATUS_KEYS, TIMER_ROOM };
