/* @layer renderer-app @kind logic */
import type { I18n } from '@drizztdourden08/brock-core/i18n';
import { MINUTE } from './hide-draft.constants';

const timeText = (seconds: number, t: I18n['t']): string => (
  seconds % MINUTE === 0 ? t('hide-and-seek:value.minutes', { count: seconds / MINUTE }) : t('hide-and-seek:value.seconds', { count: seconds })
);

export { timeText };
