/* @layer renderer-app @kind logic */
import type { I18n } from '@drizztdourden08/brock-core/i18n';

const fixedSplitNames = (t: I18n['t']): Partial<Record<string, string>> => ({
  escape: t('widgets:timer.split.escape'),
  'master-sword': t('widgets:timer.split.master-sword'),
  agahnim: t('widgets:timer.split.agahnim'),
  'agahnim-again': t('widgets:timer.split.agahnim-again'),
  'triforce-room': t('widgets:timer.split.triforce-room'),
  manual: t('widgets:timer.split.manual'),
});

export { fixedSplitNames };
