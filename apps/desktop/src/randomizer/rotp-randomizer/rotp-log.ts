/* @layer renderer-app @kind logic */
import { appRandomizerLog } from '@drizztdourden08/brock-randomizer/renderer';
import type { RandomizerLog } from '@drizztdourden08/brock-randomizer';
import { lineFilter, log } from '@app/log-bus';

const rotpLog: RandomizerLog = (message, level, line) => {
  if (line === 'rerollFailed') log.error(message);
  else appRandomizerLog(lineFilter.current?.(message) ?? message, level);
};

export { rotpLog };
