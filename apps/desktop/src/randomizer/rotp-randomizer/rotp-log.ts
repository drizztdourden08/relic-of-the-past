/* @layer renderer-app @kind logic */
import { appRandomizerLog } from '@drizztdourden08/brock-randomizer/renderer';
import type { RandomizerLog } from '@drizztdourden08/brock-randomizer';
import { namedLogLine } from '@app/game/online-names';
import { lineFilter, log } from '@app/log-bus';

const rotpLog: RandomizerLog = (message, level, line) => {
  if (line === 'rerollFailed') {
    log.error(message);
    return;
  }
  const named = namedLogLine(message);
  appRandomizerLog(lineFilter.current?.(named) ?? named, level);
};

export { rotpLog };
