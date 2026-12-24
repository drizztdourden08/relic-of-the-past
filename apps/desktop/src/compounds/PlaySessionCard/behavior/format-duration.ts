/* @layer renderer-components @kind logic */
import type { I18n } from '@drizztdourden08/brock-core/i18n';

const formatDuration = (ms: number, t: I18n['t']): string => {
  const totalMinutes = Math.floor(ms / 60000);
  if (totalMinutes < 60) return t('compounds:play-session-card.minutes', { minutes: totalMinutes });
  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;
  return minutes > 0
    ? t('compounds:play-session-card.hours-minutes', { hours, minutes })
    : t('compounds:play-session-card.hours', { hours });
};

export { formatDuration };
