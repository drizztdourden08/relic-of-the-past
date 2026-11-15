/* @layer renderer-appshell @kind logic */
import type { StartupLoad } from '@app/startup-options';

const missingStartupStateMessage = (load: StartupLoad): string => {
  if (load.kind === 'quick') return `Quick save ${load.slot + 1} was not found`;
  if (load.kind === 'named') return `The save "${load.name}" was not found`;
  return 'No auto-save was found';
};

export { missingStartupStateMessage };
