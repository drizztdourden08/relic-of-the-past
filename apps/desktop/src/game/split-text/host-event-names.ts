/* @layer renderer-app @kind logic */
import type { I18n } from '@drizztdourden08/brock-core/i18n';

const hostEventNames = (t: I18n['t']): Partial<Record<string, string>> => ({
  escape: t('widgets:timer.event.escape'),
  'master-sword': t('widgets:timer.event.master-sword'),
});

export { hostEventNames };
