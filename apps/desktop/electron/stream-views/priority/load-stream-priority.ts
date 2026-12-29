/* @layer electron-main @kind logic */
import { getPriority, setPriority } from 'os';
import { app } from 'electron';
import { createStreamPriority } from './create-stream-priority';
import { RAISING_SYSTEMS } from './load-stream-priority.constants';
import type { PriorityDeps, StreamPriority } from './priority.type';

const loadStreamPriority = (log: PriorityDeps['log']): StreamPriority => createStreamPriority({
  supported: RAISING_SYSTEMS.includes(process.platform),
  processIds: () => app.getAppMetrics().map(({ pid }) => pid),
  read: getPriority,
  write: setPriority,
  log,
});

export { loadStreamPriority };
