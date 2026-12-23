/* @layer renderer-appshell @kind logic */
import { msg } from '@drizztdourden08/brock-core/i18n';
import type { Message } from '@drizztdourden08/brock-core/i18n';
import type { StartupLoad } from '@app/startup-options';

const missingStartupStateMessage = (load: StartupLoad): Message => {
  if (load.kind === 'quick') return msg('settings-startup:missing.quick', { number: load.slot + 1 });
  if (load.kind === 'named') return msg('settings-startup:missing.named', { name: load.name });
  return msg('settings-startup:missing.auto');
};

export { missingStartupStateMessage };
