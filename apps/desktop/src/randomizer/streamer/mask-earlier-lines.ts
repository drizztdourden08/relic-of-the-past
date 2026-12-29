/* @layer renderer-app @kind logic */
import { getEntries } from '@app/log-bus';
import { maskLogLine } from './mask-log-line';

const maskEarlierLines = (): void => {
  for (const entry of getEntries()) entry.message = maskLogLine(entry.message);
};

export { maskEarlierLines };
