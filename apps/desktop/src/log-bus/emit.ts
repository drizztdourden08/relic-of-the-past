/* @layer renderer-lib @kind logic */
import { getAppLog } from '@drizztdourden08/brock-react';
import { lineFilter } from './line-filter';
import type { LogChannel, LogLevel } from './log-bus.type';

const emit = (channel: LogChannel, level: LogLevel, message: string): void => {
  const line = lineFilter.current?.(message) ?? message;
  if (channel === 'error') getAppLog().error(line);
  else getAppLog().log(channel, line, level);
};

export { emit };
